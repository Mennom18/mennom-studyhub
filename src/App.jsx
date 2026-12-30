
import React, { useEffect, useMemo, useRef, useState } from "react";
import "./styles.css";
import { courses, questionBank } from "./questionBank";
import { studyMaterials } from "./studyMaterials";
import Auth from "./Auth";
import TRCN from "./TRCN";
import { supabase } from "./supabase";

const FREE_QUESTION_LIMIT = 30;
const PREMIUM_QUESTION_LIMIT = 100;
const FREE_MATERIAL_LIMIT = 2;
const PREMIUM_MATERIAL_LIMIT = 5;
const SECONDS_PER_QUESTION = 20;
const STORAGE_KEY = "mennom_questions_used";
const PLANNER_KEY = "mennom_study_tasks";

// SHUFFLE QUESTIONS AND ANSWER OPTIONS
function shuffleArray(items) {
  const array = [...items];

  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
}

function prepareQuestions(questions, count) {
  return shuffleArray(questions).slice(0, count).map((question) => {
    const options = question.options.map((option, index) => ({
      text: option,
      isCorrect: index === question.answer,
    }));

    const shuffledOptions = shuffleArray(options);

    return {
      ...question,
      shuffledOptions,
      correctAnswer: shuffledOptions.findIndex(
        (option) => option.isCorrect
      ),
    };
  });
}

// READ COMPLETE EDGE FUNCTION ERRORS
async function getFunctionErrorMessage(error) {
  let message = error?.message || "An unexpected error occurred.";

  if (error?.context) {
    try {
      const response = await error.context.clone().json();

      message = [
        response?.error || response?.message || message,
        response?.details ? `Details: ${response.details}` : "",
        response?.code ? `Code: ${response.code}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    } catch {
      try {
        const responseText = await error.context.clone().text();

        if (responseText) {
          message = responseText;
        }
      } catch {
        // Keep the original error message.
      }
    }
  }

  return message;
}

// AUTHENTICATED EDGE FUNCTION REQUEST
async function invokeAuthenticatedFunction(functionName, options = {}) {
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) {
    throw sessionError;
  }

  if (!session?.access_token) {
    throw new Error(
      "Your login session has expired. Please log out and log in again."
    );
  }

  const { data, error } = await supabase.functions.invoke(
    functionName,
    {
      ...options,
      headers: {
        ...(options.headers || {}),
        Authorization: `Bearer ${session.access_token}`,
      },
    }
  );

  if (error) {
    throw new Error(await getFunctionErrorMessage(error));
  }

  return data;
}

function App() {
  const [activePage, setActivePage] = useState("Home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // STUDENT ACCOUNT
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // SUBSCRIPTION
  const [subscription, setSubscription] = useState(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [subscriptionError, setSubscriptionError] = useState("");

  // PAYSTACK
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");
  const paymentVerificationRef = useRef("");
  const callbackProcessingRef = useRef(false);

  // CBT
  const [selectedCourse, setSelectedCourse] = useState("");
  const [examQuestions, setExamQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [cbtSearch, setCbtSearch] = useState("");
  const [scoreEmailLoading, setScoreEmailLoading] = useState(false);
  const [scoreEmailMessage, setScoreEmailMessage] = useState("");

  // FREE CBT ALLOWANCE
  const [questionsUsed, setQuestionsUsed] = useState(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY) || 0);

    return Math.min(
      FREE_QUESTION_LIMIT,
      Math.max(0, saved)
    );
  });

  // GPA
  const [gpaCourses, setGpaCourses] = useState([
    { id: 1, name: "", grade: "A", unit: 3 },
  ]);

  // STUDY PLANNER
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(PLANNER_KEY) || "[]");
    } catch {
      return [];
    }
  });

  const [newTask, setNewTask] = useState("");
  const [newTaskDate, setNewTaskDate] = useState("");

  // LIBRARY
  const [librarySearch, setLibrarySearch] = useState("");
  const [selectedLibraryCourse, setSelectedLibraryCourse] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState(null);

  // RESTORE LOGIN SESSION
  useEffect(() => {
    let mounted = true;

    async function restoreSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Session error:", error.message);
      }

      setUser(data?.session?.user || null);
      setAuthLoading(false);
    }

    restoreSession();

    const {
      data: { subscription: authListener },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const signedInUser = session?.user || null;

      setUser(signedInUser);

      if (event === "SIGNED_IN" && signedInUser) {
        setActivePage("Home");
        setMobileMenuOpen(false);
        setSelectedMaterial(null);
        setSelectedLibraryCourse(null);
      }

      if (event === "SIGNED_OUT") {
        setActivePage("Home");
        setSubscription(null);
        setSelectedMaterial(null);
        setSelectedLibraryCourse(null);
        setExamStarted(false);
        setExamSubmitted(false);
        setPaymentMessage("");
        paymentVerificationRef.current = "";
        callbackProcessingRef.current = false;
      }
    });

    return () => {
      mounted = false;
      authListener.unsubscribe();
    };
  }, []);

  // PROTECT ALL FEATURE PAGES
  useEffect(() => {
    if (!authLoading && !user) {
      const publicPages = ["Home", "Account"];

      if (!publicPages.includes(activePage)) {
        setActivePage("Account");
        setMobileMenuOpen(false);
      }
    }
  }, [user, authLoading, activePage]);

  // LOAD SUBSCRIPTION
  useEffect(() => {
    let mounted = true;

    async function loadSubscription() {
      if (!user) {
        setSubscription(null);
        setSubscriptionError("");
        setSubscriptionLoading(false);
        return;
      }

      setSubscriptionLoading(true);
      setSubscriptionError("");

      const { data, error } = await supabase
        .from("subscriptions")
        .select("status, current_period_end")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!mounted) return;

      if (error) {
        console.error("Subscription lookup error:", error.message);

        setSubscriptionError(
          "We could not check your subscription. Please refresh and try again."
        );

        setSubscription(null);
      } else {
        setSubscription(data || null);
      }

      setSubscriptionLoading(false);
    }

    loadSubscription();

    return () => {
      mounted = false;
    };
  }, [user?.id]);

  // PREMIUM ACCESS
  const isPremium =
    subscription?.status === "active" &&
    subscription?.current_period_end &&
    new Date(subscription.current_period_end).getTime() > Date.now();

  const remainingQuestions = isPremium
    ? null
    : Math.max(0, FREE_QUESTION_LIMIT - questionsUsed);

  const progressPercentage = isPremium
    ? 100
    : (questionsUsed / FREE_QUESTION_LIMIT) * 100;

  // SAVE CBT ALLOWANCE
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(questionsUsed));
  }, [questionsUsed]);

  // SAVE PLANNER
  useEffect(() => {
    localStorage.setItem(PLANNER_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // CBT TIMER
  useEffect(() => {
    if (!examStarted || examSubmitted) return;

    if (timeLeft <= 0) {
      finishExam();
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => clearTimeout(timer);
  }, [examStarted, examSubmitted, timeLeft]);

  // CBT BROWSER BACK: return to the CBT course list.
  useEffect(() => {
    function handleCbtPopState() {
      if (activePage === "CBT Practice" && (examStarted || examSubmitted)) {
        resetExam();
      }
    }

    window.addEventListener("popstate", handleCbtPopState);

    return () => {
      window.removeEventListener("popstate", handleCbtPopState);
    };
  }, [activePage, examStarted, examSubmitted]);

  // NAVIGATION
  function navigate(page) {
    if (!user && page !== "Home" && page !== "Account") {
      setActivePage("Account");
      setMobileMenuOpen(false);
      return;
    }

    setActivePage(page);
    setMobileMenuOpen(false);
  }

  // AUTH SUCCESS
  function handleAuthSuccess(signedInUser) {
    setUser(signedInUser);
    setActivePage("Home");
    setMobileMenuOpen(false);
    setSelectedMaterial(null);
    setSelectedLibraryCourse(null);
  }

  // STUDENT NAME
  const studentName =
    user?.user_metadata?.full_name ||
    user?.user_metadata?.name ||
    user?.user_metadata?.display_name ||
    user?.email?.split("@")[0] ||
    "Student";

  // LOGOUT
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert("Unable to log out: " + error.message);
      return;
    }

    setSubscription(null);
    setUser(null);
    setSelectedMaterial(null);
    setSelectedLibraryCourse(null);
    setExamStarted(false);
    setExamSubmitted(false);
    setActivePage("Home");
    setPaymentMessage("");
  }

  // REFRESH SUBSCRIPTION
  async function refreshSubscription() {
    if (!user) return;

    setSubscriptionLoading(true);
    setSubscriptionError("");

    const { data, error } = await supabase
      .from("subscriptions")
      .select("status, current_period_end")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error) {
      console.error("Subscription refresh error:", error.message);
      setSubscriptionError("Unable to refresh subscription status.");
    } else {
      setSubscription(data || null);
    }

    setSubscriptionLoading(false);
  }

  // START PAYSTACK CHECKOUT
  async function handleSubscribe() {
    if (!user) {
      navigate("Account");
      return;
    }

    if (isPremium) {
      navigate("Account");
      return;
    }

    if (paymentLoading) return;

    setPaymentLoading(true);
    setPaymentMessage("");

    try {
      const data = await invokeAuthenticatedFunction(
        "initialize-payment"
      );

      if (!data?.authorization_url) {
        throw new Error(
          data?.error || "Unable to start payment. Please try again."
        );
      }

      // Redirect to Paystack checkout.
      window.location.assign(data.authorization_url);
    } catch (error) {
      console.error("Payment initialization error:", error);

      setPaymentMessage(
        error.message || "Unable to start payment. Please try again."
      );

      setPaymentLoading(false);
    }
  }

  // VERIFY EXISTING PAYMENT CALLBACK
  useEffect(() => {
    if (authLoading || !user) return;

    const params = new URLSearchParams(window.location.search);

    const reference =
      params.get("reference") ||
      params.get("trxref");

    const paymentStatus = params.get("payment");

    if (paymentStatus !== "callback") return;

    if (!reference || callbackProcessingRef.current) return;

    if (paymentVerificationRef.current === reference) return;

    callbackProcessingRef.current = true;
    paymentVerificationRef.current = reference;

    async function verifyPayment() {
      setPaymentLoading(true);
      setPaymentMessage("Verifying your payment. Please wait...");

      try {
        const data = await invokeAuthenticatedFunction(
          "verify-payment",
          {
            body: {
              reference: reference.trim(),
            },
          }
        );

        if (!data?.success) {
          throw new Error(
            data?.error || "Payment verification was unsuccessful."
          );
        }

        setSubscription({
          status: "active",
          current_period_end: data.premium_until,
        });

        setPaymentMessage(
          "Payment successful! Your Premium access is now active for 30 days."
        );

        window.history.replaceState(
          {},
          document.title,
          window.location.pathname
        );

        await refreshSubscription();
      } catch (error) {
        console.error("Payment verification error:", error);

        paymentVerificationRef.current = "";

        setPaymentMessage(
          error.message ||
            "We could not verify your payment. Please try again."
        );
      } finally {
        callbackProcessingRef.current = false;
        setPaymentLoading(false);
      }
    }

    verifyPayment();
  }, [authLoading, user?.id]);

  // MANUAL PAYMENT VERIFICATION RETRY
  async function retryPaymentVerification(reference) {
    if (!user || paymentLoading) return;

    const cleanReference = reference.trim();

    if (!cleanReference) {
      setPaymentMessage("Please enter a valid payment reference.");
      return;
    }

    setPaymentLoading(true);
    setPaymentMessage("Checking your payment with Paystack...");

    try {
      const data = await invokeAuthenticatedFunction(
        "verify-payment",
        {
          body: {
            reference: cleanReference,
          },
        }
      );

      if (!data?.success) {
        throw new Error(
          data?.error || "Payment has not been verified."
        );
      }

      setSubscription({
        status: "active",
        current_period_end: data.premium_until,
      });

      setPaymentMessage(
        "Payment verified successfully! Premium is active for 30 days."
      );

      await refreshSubscription();
    } catch (error) {
      console.error("Manual verification error:", error);

      setPaymentMessage(
        error.message || "Payment verification failed."
      );
    } finally {
      setPaymentLoading(false);
    }
  }

  // CBT START
  function startExam(courseName) {
    if (!user) {
      navigate("CBT Practice");
      return;
    }

    const availableQuestions = questionBank[courseName] || [];

    if (!isPremium && remainingQuestions <= 0) {
      alert(
        "You have used your 30 free questions. Subscribe for ₦100 monthly to access up to 100 CBT questions per course session."
      );

      return;
    }

    if (availableQuestions.length === 0) {
      alert("No questions are available for this course yet.");
      return;
    }

    const allowedCount = isPremium
      ? PREMIUM_QUESTION_LIMIT
      : remainingQuestions;

    const questionCount = Math.min(
      allowedCount,
      availableQuestions.length
    );

    setSelectedCourse(courseName);

    setExamQuestions(
      prepareQuestions(availableQuestions, questionCount)
    );

    setCurrentQuestion(0);
    setSelectedAnswers({});
    setExamSubmitted(false);
    setExamStarted(true);
    setTimeLeft(questionCount * SECONDS_PER_QUESTION);
  }

  function chooseAnswer(optionIndex) {
    if (examSubmitted || !user) return;

    setSelectedAnswers((previous) => ({
      ...previous,
      [currentQuestion]: optionIndex,
    }));
  }

  function finishExam() {
    if (!user || !examStarted || examSubmitted) return;

    setExamSubmitted(true);
    setExamStarted(false);

    if (!isPremium) {
      setQuestionsUsed((previous) =>
        Math.min(
          FREE_QUESTION_LIMIT,
          previous + examQuestions.length
        )
      );
    }
  }

  async function emailScorecard() {
    if (!user?.email) {
      setScoreEmailMessage("No email address is attached to your account. Please update your account email and try again.");
      return;
    }

    setScoreEmailLoading(true);
    setScoreEmailMessage("");

    try {
      const data = await invokeAuthenticatedFunction("email-scorecard", {
        body: {
          course: selectedCourse,
          score,
          total: examQuestions.length,
          percentage,
          completedAt: new Date().toISOString(),
        },
      });

      if (!data?.success) {
        throw new Error(data?.error || "The scorecard could not be sent.");
      }

      setScoreEmailMessage(`A copy of your scorecard has been sent to ${user.email}.`);
    } catch (error) {
      console.error("Scorecard email error:", error);
      setScoreEmailMessage(error.message || "Unable to send the scorecard. Please try again.");
    } finally {
      setScoreEmailLoading(false);
    }
  }

  function resetExam() {
    setExamStarted(false);
    setExamSubmitted(false);
    setExamQuestions([]);
    setSelectedAnswers({});
    setCurrentQuestion(0);
    setTimeLeft(0);
  }

  const score = examQuestions.reduce(
    (total, question, index) =>
      total +
      (selectedAnswers[index] === question.correctAnswer ? 1 : 0),
    0
  );

  const percentage = examQuestions.length
    ? Math.round((score / examQuestions.length) * 100)
    : 0;

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  }

  // GPA CALCULATOR
  const gradePoints = {
    A: 5,
    B: 4,
    C: 3,
    D: 2,
    E: 1,
    F: 0,
  };

  const totalUnits = gpaCourses.reduce(
    (total, course) => total + Number(course.unit || 0),
    0
  );

  const totalGradePoints = gpaCourses.reduce(
    (total, course) =>
      total +
      gradePoints[course.grade] * Number(course.unit || 0),
    0
  );

  const calculatedGPA =
    totalUnits > 0
      ? (totalGradePoints / totalUnits).toFixed(2)
      : "0.00";

  function addGpaCourse() {
    setGpaCourses((previous) => [
      ...previous,
      {
        id: Date.now(),
        name: "",
        grade: "A",
        unit: 3,
      },
    ]);
  }

  function updateGpaCourse(id, field, value) {
    setGpaCourses((previous) =>
      previous.map((course) =>
        course.id === id
          ? { ...course, [field]: value }
          : course
      )
    );
  }

  function removeGpaCourse(id) {
    setGpaCourses((previous) =>
      previous.filter((course) => course.id !== id)
    );
  }

  // STUDY PLANNER
  function addTask() {
    if (!user) {
      navigate("Study Planner");
      return;
    }

    if (!newTask.trim()) {
      alert("Please enter a study task.");
      return;
    }

    setTasks((previous) => [
      {
        id: Date.now(),
        title: newTask.trim(),
        date: newTaskDate,
        completed: false,
      },
      ...previous,
    ]);

    setNewTask("");
    setNewTaskDate("");
  }

  function toggleTask(id) {
    if (!user) {
      navigate("Study Planner");
      return;
    }

    setTasks((previous) =>
      previous.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  function deleteTask(id) {
    if (!user) {
      navigate("Study Planner");
      return;
    }

    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  // CBT COURSE SEARCH
  const filteredCbtCourses = useMemo(() => {
    const search = cbtSearch.trim().toLowerCase();

    if (!search) return courses;

    return courses.filter((course) =>
      `${course.name} ${course.title} ${course.level || ""}`
        .toLowerCase()
        .includes(search)
    );
  }, [cbtSearch]);

  // LIBRARY SEARCH
  const filteredCourses = useMemo(() => {
    const search = librarySearch.toLowerCase();

    return courses.filter(
      (course) =>
        course.name.toLowerCase().includes(search) ||
        course.title.toLowerCase().includes(search)
    );
  }, [librarySearch]);

  const selectedCourseMaterials = useMemo(() => {
    if (!selectedLibraryCourse) return [];

    return studyMaterials.filter(
      (material) => material.course === selectedLibraryCourse
    );
  }, [selectedLibraryCourse]);

  const freeMaterials = selectedCourseMaterials.filter(
    (material) => material.type !== "Premium"
  );

  const premiumMaterials = selectedCourseMaterials.filter(
    (material) => material.type === "Premium"
  );

  const visibleMaterials = isPremium
    ? selectedCourseMaterials
    : freeMaterials.slice(0, FREE_MATERIAL_LIMIT);

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  function openMaterial(material) {
    if (!user) {
      navigate("Library");
      return;
    }

    if (material.type === "Premium" && !isPremium) {
      alert(
        "This study material is available to Premium subscribers. Subscribe for ₦100 monthly to unlock all five materials in every course."
      );

      navigate("Account");
      return;
    }

    setSelectedMaterial(material);
  }

  function backToLibraryCourse() {
    setSelectedMaterial(null);
  }

  // PREMIUM PLAN CARD
  function PremiumPlanCard({ compact = false }) {
    return (
      <div
        className="premium-message"
        style={{
          marginTop: compact ? "22px" : "28px",
          padding: compact ? "22px 24px" : "28px",
          borderRadius: "18px",
          display: "grid",
          gridTemplateColumns: compact
            ? "minmax(0, 1fr) auto"
            : "1fr",
          alignItems: "center",
          gap: "10px 20px",
        }}
      >
        <span className="course-level">
          MENNOM STUDYHUB PREMIUM
        </span>

        <h2
          style={{
            marginTop: compact ? "6px" : "12px",
            marginBottom: "4px",
          }}
        >
          ₦100 / month
        </h2>

        <p style={{ margin: 0, gridColumn: "1 / -1" }}>
          Unlock up to 100 CBT questions per session, all five study
          materials in every course, and the complete TRCN preparation section.
        </p>

        {!compact && (
          <div
            style={{
              display: "grid",
              gap: "8px",
              margin: "16px 0",
            }}
          >
            <p>✓ Up to 100 CBT questions per course practice session</p>
            <p>✓ All 5 study materials in every available course</p>
            <p>✓ Complete TRCN preparation: notes, practice and mock exams</p>
            <p>✓ Free plan remains available without subscribing</p>
          </div>
        )}

        <p
          style={{
            fontSize: "13px",
            margin: 0,
            gridColumn: "1 / -1",
          }}
        >
          {isPremium
            ? "Your Premium subscription is active."
            : "Subscribe securely through Paystack. Premium lasts 30 days."}
        </p>

        {paymentMessage && (
          <p
            role="status"
            style={{
              gridColumn: "1 / -1",
              margin: "8px 0 0",
              color: paymentMessage.toLowerCase().includes("successful")
                ? "#15803d"
                : "#b45309",
              fontWeight: 600,
              fontSize: "13px",
              whiteSpace: "pre-wrap",
            }}
          >
            {paymentMessage}
          </p>
        )}

        <button
          className="primary-button"
          style={{
            marginTop: "8px",
            gridColumn: "1 / -1",
          }}
          disabled={paymentLoading}
          onClick={() =>
            isPremium ? navigate("Account") : handleSubscribe()
          }
        >
          {paymentLoading
            ? "Please wait..."
            : isPremium
            ? "View My Subscription"
            : "Subscribe Now – ₦100"}
        </button>
      </div>
    );
  }

  // LOADING SCREEN
  if (authLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          color: "#2563eb",
          fontWeight: 700,
        }}
      >
        Loading MENNOM STUDYHUB...
      </div>
    );
  }

  return (
    <div className="app">
      {/* NAVIGATION */}
      <header className="navbar">
        <div className="nav-container">
          <div
            className="logo"
            onClick={() => navigate("Home")}
            role="button"
          >
            <span className="logo-icon">M</span>
            <span>
              MENNOM <strong>STUDYHUB</strong>
            </span>
          </div>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>

          <nav
            className={
              mobileMenuOpen ? "nav-links open" : "nav-links"
            }
          >
            {[
              "Home",
              "CBT Practice",
              "GPA Calculator",
              "Study Planner",
              "Library",
              "TRCN Preparation",
              "Account",
            ].map((page) => (
              <button
                key={page}
                className={
                  activePage === page
                    ? "nav-link active"
                    : "nav-link"
                }
                onClick={() => navigate(page)}
              >
                {page}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* HOME PAGE */}
        {activePage === "Home" && (
          <>
            <section className="hero">
              <div className="hero-content">
                {user && (
                  <h2
                    style={{
                      color: "#2563eb",
                      marginBottom: "12px",
                    }}
                  >
                    Welcome back, {studentName}! 👋
                  </h2>
                )}

                <span className="hero-label">
                  YOUR ACADEMIC SUCCESS STARTS HERE
                </span>

                <h1>
                  Study Smarter.
                  <br />
                  Achieve <span>More.</span>
                </h1>

                <p>
                  Your all-in-one academic companion for CBT
                  practice, GPA calculation, study planning
                  and learning resources.
                </p>

                <div className="hero-buttons">
                  <button
                    className="primary-button"
                    onClick={() => navigate("CBT Practice")}
                  >
                    Start Practising
                  </button>

                  <button
                    className="secondary-button"
                    onClick={() => navigate("Library")}
                  >
                    Explore Courses
                  </button>
                </div>
              </div>

              <div className="hero-card">
                <div className="hero-card-top">
                  <span>YOUR STUDY PROGRESS</span>
                  <span>
                    {user
                      ? isPremium
                        ? "PREMIUM PLAN"
                        : "FREE PLAN"
                      : "STUDENT PLAN"}
                  </span>
                </div>

                <h2>
                  {user
                    ? isPremium
                      ? "100"
                      : remainingQuestions
                    : courses.length}
                </h2>

                <p>
                  {user
                    ? isPremium
                      ? "Questions available per practice session"
                      : "Free CBT questions remaining"
                    : "Courses available to explore"}
                </p>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${
                        user ? progressPercentage : 100
                      }%`,
                    }}
                  />
                </div>

                <small>
                  {user
                    ? isPremium
                      ? "Premium CBT access"
                      : `${questionsUsed} of ${FREE_QUESTION_LIMIT} questions used`
                    : "Create an account to start learning"}
                </small>
              </div>
            </section>

            <section className="stats-section">
              <div className="stat-card">
                <h2>{courses.length}</h2>
                <p>Available Courses</p>
              </div>

              <div className="stat-card">
                <h2>30</h2>
                <p>Free CBT Questions</p>
              </div>

              <div className="stat-card">
                <h2>100</h2>
                <p>Premium CBT Questions</p>
              </div>

              <div className="stat-card">
                <h2>₦100</h2>
                <p>Monthly Premium Plan</p>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <span>CHOOSE YOUR ACCESS</span>
                <h2>Start Free. Upgrade When You're Ready.</h2>
                <p>
                  See what is included before you begin using
                  MENNOM STUDYHUB.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(250px, 1fr))",
                  gap: "22px",
                  alignItems: "stretch",
                }}
              >
                <div
                  className="tool-card"
                  style={{ textAlign: "left" }}
                >
                  <span className="course-level">FREE PLAN</span>
                  <h2 style={{ margin: "14px 0" }}>₦0</h2>
                  <p>
                    Good for getting started and trying the platform.
                  </p>
                  <p style={{ marginTop: "12px" }}>
                    ✓ 30 CBT questions total
                  </p>
                  <p>✓ 2 free study materials per course</p>
                  <p>✓ GPA Calculator</p>
                  <p>✓ Study Planner</p>
                  <button onClick={() => navigate("CBT Practice")}>
                    Continue with Free →
                  </button>
                </div>

                <div
                  className="tool-card"
                  style={{
                    textAlign: "left",
                    border: "2px solid #2563eb",
                  }}
                >
                  <span className="course-level">PREMIUM PLAN</span>
                  <h2 style={{ margin: "14px 0" }}>
                    ₦100 <small>/ month</small>
                  </h2>
                  <p>
                    More practice, complete course materials and TRCN preparation.
                  </p>
                  <p style={{ marginTop: "12px" }}>
                    ✓ Up to 100 CBT questions per course session
                  </p>
                  <p>✓ All 5 study materials per course</p>
                  <p>✓ Full TRCN preparation section</p>
                  <p>✓ Includes all free-plan tools</p>
                  <p>✓ One subscription unlocks CBT, Library and TRCN preparation</p>
                  <button
                    disabled={paymentLoading}
                    onClick={() =>
                      user ? handleSubscribe() : navigate("Account")
                    }
                  >
                    {paymentLoading
                      ? "Please wait..."
                      : "Subscribe – ₦100"}
                  </button>
                </div>
              </div>
            </section>

            <section className="section">
              <div className="section-heading">
                <span>WHAT YOU CAN DO</span>
                <h2>Your Academic Tools</h2>
                <p>Everything you need to organise your studies.</p>
              </div>

              <div className="tools-grid">
                {[
                  {
                    icon: "📝",
                    title: "CBT Practice",
                    description:
                      "Practise multiple-choice questions and review your answers.",
                    page: "CBT Practice",
                    button: "Start Practice →",
                  },
                  {
                    icon: "📊",
                    title: "GPA Calculator",
                    description:
                      "Calculate your grade point average using a 5-point scale.",
                    page: "GPA Calculator",
                    button: "Calculate GPA →",
                  },
                  {
                    icon: "📅",
                    title: "Study Planner",
                    description:
                      "Organise your reading schedule and track your tasks.",
                    page: "Study Planner",
                    button: "Plan Studies →",
                  },
                  {
                    icon: "📚",
                    title: "Course Library",
                    description:
                      "Read course notes and access available learning materials.",
                    page: "Library",
                    button: "Explore Library →",
                  },
                  {
                    icon: "🎓",
                    title: "TRCN Preparation",
                    description:
                      "Prepare for the TRCN Professional Qualifying Examination with study notes, practice questions and mock tests.",
                    page: "TRCN Preparation",
                    button: "Prepare for TRCN →",
                  },
                ].map((tool) => (
                  <div className="tool-card" key={tool.title}>
                    <div className="tool-icon">{tool.icon}</div>
                    <h3>{tool.title}</h3>
                    <p>{tool.description}</p>
                    <button onClick={() => navigate(tool.page)}>
                      {tool.button}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="section courses-section">
              <div className="section-heading">
                <span>START LEARNING</span>
                <h2>Available Courses</h2>
                <p>Our initial CBT practice courses.</p>
              </div>

              <div className="courses-grid">
                {courses.map((course) => (
                  <div className="course-card" key={course.name}>
                    <span className="course-level">{course.level}</span>
                    <h3>{course.name}</h3>
                    <p>{course.title}</p>
                    <button
                      onClick={() => {
                        setSelectedCourse(course.name);
                        navigate("CBT Practice");
                      }}
                    >
                      Practise Now →
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* CBT PRACTICE */}
        {activePage === "CBT Practice" && (
          <section
            className="inner-page"
            style={{
              maxWidth: "1120px",
              margin: "0 auto",
              paddingLeft: "20px",
              paddingRight: "20px",
            }}
          >
            <div
              className="page-heading"
              style={{ marginBottom: "26px" }}
            >
              <span>TEST YOUR KNOWLEDGE</span>
              <h1>CBT Practice</h1>
              <p>
                Choose a course, practise at your pace and review your performance.
              </p>
            </div>

            {!examStarted && !examSubmitted && (
              <>
                <div
                  className="trial-card"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(0, 1fr) auto",
                    alignItems: "center",
                    gap: "8px 18px",
                    padding: "18px 22px",
                    marginBottom: "24px",
                    borderRadius: "16px",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 5px" }}>
                      {isPremium
                        ? "Premium CBT access"
                        : "Your free practice allowance"}
                    </h3>
                    <p style={{ margin: 0, fontSize: "14px" }}>
                      {isPremium
                        ? "You can practise up to 100 questions in each session."
                        : `${remainingQuestions} free questions remaining out of 30 total.`}
                    </p>
                  </div>

                  <strong
                    style={{
                      fontSize: "22px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {isPremium ? "100" : `${remainingQuestions}/30`}
                  </strong>

                  <div
                    className="progress-track"
                    style={{
                      gridColumn: "1 / -1",
                      width: "100%",
                      marginTop: "5px",
                    }}
                  >
                    <div
                      className="progress-fill"
                      style={{
                        width: `${progressPercentage}%`,
                      }}
                    />
                  </div>
                </div>

                <div
                  className="cbt-container"
                  style={{
                    padding: "28px",
                    borderRadius: "20px",
                    margin: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "end",
                      gap: "12px",
                      marginBottom: "18px",
                    }}
                  >
                    <div>
                      <h2 style={{ margin: "0 0 6px" }}>
                        Select your course
                      </h2>
                      <p
                        style={{
                          margin: 0,
                          color: "#64748b",
                          fontSize: "14px",
                        }}
                      >
                        Choose one of the available courses to begin.
                      </p>
                    </div>

                    <span
                      style={{
                        color: "#64748b",
                        fontSize: "13px",
                        fontWeight: 600,
                      }}
                    >
                      {courses.length} COURSES
                    </span>
                  </div>

                  <div
                    style={{
                      position: "relative",
                      marginBottom: "22px",
                    }}
                  >
                    <span
                      style={{
                        position: "absolute",
                        left: "16px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "#64748b",
                        fontSize: "19px",
                        pointerEvents: "none",
                      }}
                    >
                      ⌕
                    </span>

                    <input
                      className="library-search"
                      type="search"
                      value={cbtSearch}
                      onChange={(event) =>
                        setCbtSearch(event.target.value)
                      }
                      placeholder="Search by course code or title..."
                      aria-label="Search CBT courses"
                      style={{
                        width: "100%",
                        boxSizing: "border-box",
                        padding: "14px 16px 14px 44px",
                        borderRadius: "12px",
                        margin: 0,
                      }}
                    />
                  </div>

                  <div
                    className="course-selection"
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(min(100%, 245px), 1fr))",
                      gap: "16px",
                      alignItems: "stretch",
                    }}
                  >
                    {filteredCbtCourses.map((course) => (
                      <button
                        key={course.name}
                        type="button"
                        className={
                          selectedCourse === course.name
                            ? "course-select-card selected"
                            : "course-select-card"
                        }
                        onClick={() => {
                          const courseQuestions = questionBank[course.name] || [];
                          const canStart =
                            user &&
                            courseQuestions.length > 0 &&
                            (isPremium || remainingQuestions > 0);

                          startExam(course.name);

                          if (canStart) {
                            window.history.pushState(
                              { mennomCbt: true },
                              "",
                              window.location.href
                            );
                          }
                        }}
                        style={{
                          minHeight: "150px",
                          padding: "20px",
                          borderRadius: "15px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "flex-start",
                          justifyContent: "flex-start",
                          gap: "9px",
                          textAlign: "left",
                          width: "100%",
                          boxSizing: "border-box",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "11px",
                            letterSpacing: "0.08em",
                            fontWeight: 700,
                            color: "#64748b",
                          }}
                        >
                          {course.level || "AVAILABLE COURSE"}
                        </span>

                        <strong
                          style={{
                            fontSize: "19px",
                            lineHeight: 1.25,
                          }}
                        >
                          {course.name}
                        </strong>

                        <span
                          style={{
                            lineHeight: 1.5,
                            minHeight: "42px",
                          }}
                        >
                          {course.title}
                        </span>

                        <small
                          style={{
                            marginTop: "auto",
                            color: "#64748b",
                          }}
                        >
                          {(questionBank[course.name] || []).length} practice questions
                        </small>
                      </button>
                    ))}
                  </div>

                  {filteredCbtCourses.length === 0 && (
                    <p
                      className="empty-state"
                      style={{
                        marginTop: "18px",
                        textAlign: "center",
                      }}
                    >
                      No courses match “{cbtSearch}”. Try another course code or title.
                    </p>
                  )}

                  {!isPremium && remainingQuestions <= 0 && (
                    <p
                      className="empty-state"
                      style={{ marginTop: "15px" }}
                    >
                      Your 30 free CBT questions have been used. Visit your account page to subscribe to Premium.
                    </p>
                  )}
                </div>

                <PremiumPlanCard compact />
              </>
            )}

            {examStarted && examQuestions.length > 0 && (
              <div className="cbt-container">
                <div className="cbt-heading">
                  <div>
                    <h2>{selectedCourse} Practice</h2>
                    <p>
                      Question {currentQuestion + 1} of {examQuestions.length}
                    </p>
                  </div>

                  <div className="timer">
                    ⏱ {formatTime(timeLeft)}
                  </div>
                </div>

                <div className="cbt-progress">
                  <div
                    style={{
                      width: `${
                        ((currentQuestion + 1) / examQuestions.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <div className="question-card">
                  <span className="question-number">
                    QUESTION {currentQuestion + 1}
                  </span>

                  <h3>{examQuestions[currentQuestion].question}</h3>

                  <div className="answer-options">
                    {examQuestions[currentQuestion].shuffledOptions.map(
                      (option, index) => (
                        <button
                          key={index}
                          className={
                            selectedAnswers[currentQuestion] === index
                              ? "answer-option selected"
                              : "answer-option"
                          }
                          onClick={() => chooseAnswer(index)}
                        >
                          <span className="option-letter">
                            {String.fromCharCode(65 + index)}
                          </span>
                          {option.text}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="question-navigation">
                  <button
                    className="secondary-button"
                    disabled={currentQuestion === 0}
                    onClick={() =>
                      setCurrentQuestion((previous) => previous - 1)
                    }
                  >
                    Previous
                  </button>

                  <span>
                    {Object.keys(selectedAnswers).length} answered
                  </span>

                  {currentQuestion < examQuestions.length - 1 ? (
                    <button
                      className="primary-button"
                      onClick={() =>
                        setCurrentQuestion((previous) => previous + 1)
                      }
                    >
                      Next Question
                    </button>
                  ) : (
                    <button
                      className="primary-button"
                      onClick={finishExam}
                    >
                      Submit Practice
                    </button>
                  )}
                </div>

                <div className="question-jump">
                  {examQuestions.map((_, index) => (
                    <button
                      key={index}
                      className={
                        currentQuestion === index
                          ? "question-dot active"
                          : selectedAnswers[index] !== undefined
                          ? "question-dot answered"
                          : "question-dot"
                      }
                      onClick={() => setCurrentQuestion(index)}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {examSubmitted && (
              <div className="cbt-container result-card">
                <span>YOUR PRACTICE RESULT</span>
                <h2>Practice Completed!</h2>

                <div className="result-score">
                  {score}/{examQuestions.length}
                </div>

                <h3>{percentage}%</h3>

                <button
                  type="button"
                  className="primary-button"
                  onClick={emailScorecard}
                  disabled={scoreEmailLoading}
                  style={{ marginTop: "12px" }}
                >
                  {scoreEmailLoading ? "Sending scorecard..." : "Email Me a Copy"}
                </button>

                {scoreEmailMessage && (
                  <p role="status" aria-live="polite" style={{ marginTop: "10px" }}>
                    {scoreEmailMessage}
                  </p>
                )}

                <p>
                  {percentage >= 70
                    ? "Excellent work! Keep up the good effort."
                    : percentage >= 50
                    ? "Good effort! Keep practising to improve."
                    : "Keep studying and try again. You can improve!"}
                </p>

                <div className="review-list">
                  <h3>Answer Review</h3>

                  {examQuestions.map((question, index) => {
                    const userAnswer = selectedAnswers[index];

                    const isCorrect =
                      userAnswer === question.correctAnswer;

                    return (
                      <div className="review-item" key={index}>
                        <strong>
                          {index + 1}. {question.question}
                        </strong>

                        <p>
                          Your answer:{" "}
                          {userAnswer !== undefined
                            ? question.shuffledOptions[userAnswer].text
                            : "Not answered"}
                        </p>

                        <p
                          className={
                            isCorrect
                              ? "correct-answer"
                              : "wrong-answer"
                          }
                        >
                          Correct answer:{" "}
                          {question.shuffledOptions[question.correctAnswer].text}
                        </p>

                        <small>{question.explanation}</small>
                      </div>
                    );
                  })}
                </div>

                <p className="remaining-note">
                  {isPremium
                    ? "Your Premium access allows up to 100 questions per session."
                    : `You have ${remainingQuestions} free questions remaining.`}
                </p>

                <button
                  className="primary-button"
                  onClick={resetExam}
                >
                  Back to CBT Courses
                </button>
              </div>
            )}
          </section>
        )}

        {/* GPA CALCULATOR */}
        {activePage === "GPA Calculator" && (
          <section className="inner-page">
            <div className="page-heading">
              <span>TRACK YOUR PERFORMANCE</span>
              <h1>GPA Calculator</h1>
              <p>
                Calculate your Grade Point Average using the 5-point grading system.
              </p>
            </div>

            <div className="calculator-container">
              <div className="calculator-heading">
                <h2>Enter Your Courses</h2>
                <p>
                  Enter each course, its credit unit and your grade.
                </p>
              </div>

              {gpaCourses.map((course, index) => (
                <div className="gpa-course-row" key={course.id}>
                  <div>
                    <label>Course Name</label>
                    <input
                      type="text"
                      placeholder={`Course ${index + 1}`}
                      value={course.name}
                      onChange={(event) =>
                        updateGpaCourse(
                          course.id,
                          "name",
                          event.target.value
                        )
                      }
                    />
                  </div>

                  <div>
                    <label>Credit Unit</label>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      value={course.unit}
                      onChange={(event) =>
                        updateGpaCourse(
                          course.id,
                          "unit",
                          Math.max(0, Number(event.target.value))
                        )
                      }
                    />
                  </div>

                  <div>
                    <label>Grade</label>
                    <select
                      value={course.grade}
                      onChange={(event) =>
                        updateGpaCourse(
                          course.id,
                          "grade",
                          event.target.value
                        )
                      }
                    >
                      {Object.keys(gradePoints).map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    className="remove-course"
                    onClick={() => removeGpaCourse(course.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button
                className="secondary-button add-course-button"
                onClick={addGpaCourse}
              >
                + Add Another Course
              </button>

              <div className="gpa-result">
                <span>YOUR GPA</span>
                <h2>{calculatedGPA}</h2>
                <p>Total Credit Units: {totalUnits}</p>
              </div>

              <div className="grade-guide">
                <h3>Grade Point Guide</h3>
                <p>A = 5 | B = 4 | C = 3 | D = 2 | E = 1 | F = 0</p>
                <small>
                  This calculator uses a 5-point scale. Confirm your institution's grading system before relying on the result.
                </small>
              </div>
            </div>
          </section>
        )}

        {/* STUDY PLANNER */}
        {activePage === "Study Planner" && (
          <section className="inner-page">
            <div className="page-heading">
              <span>STAY ORGANISED</span>
              <h1>Study Planner</h1>
              <p>
                Create your study tasks, set dates and monitor your progress.
              </p>
            </div>

            <div className="planner-container">
              <div className="planner-summary">
                <div>
                  <h2>{tasks.length}</h2>
                  <p>Total Tasks</p>
                </div>

                <div>
                  <h2>{completedTasks}</h2>
                  <p>Completed</p>
                </div>

                <div>
                  <h2>{tasks.length - completedTasks}</h2>
                  <p>Pending</p>
                </div>
              </div>

              <div className="planner-form">
                <h2>Add a Study Task</h2>

                <input
                  type="text"
                  placeholder="What do you need to study?"
                  value={newTask}
                  onChange={(event) =>
                    setNewTask(event.target.value)
                  }
                />

                <input
                  type="date"
                  value={newTaskDate}
                  onChange={(event) =>
                    setNewTaskDate(event.target.value)
                  }
                />

                <button
                  className="primary-button"
                  onClick={addTask}
                >
                  + Add Task
                </button>
              </div>

              <div className="task-list">
                <h2>Your Study Tasks</h2>

                {tasks.length === 0 ? (
                  <p className="empty-state">
                    No tasks yet. Add your first study task above.
                  </p>
                ) : (
                  tasks.map((task) => (
                    <div className="task-item" key={task.id}>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                      />

                      <div className="task-details">
                        <strong
                          className={
                            task.completed ? "task-completed" : ""
                          }
                        >
                          {task.title}
                        </strong>

                        {task.date && <small>{task.date}</small>}
                      </div>

                      <button
                        className="delete-task"
                        onClick={() => deleteTask(task.id)}
                      >
                        Delete
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>
        )}

        {/* COURSE LIBRARY */}
        {activePage === "Library" && (
          <section className="inner-page">
            <div className="page-heading">
              <span>LEARNING RESOURCES</span>
              <h1>Course Library</h1>
              <p>
                Explore your courses, read study notes and access premium learning materials.
              </p>
            </div>

            <div className="library-container">
              {!selectedLibraryCourse ? (
                <>
                  <PremiumPlanCard compact />

                  <input
                    className="library-search"
                    type="text"
                    placeholder="Search courses..."
                    value={librarySearch}
                    onChange={(event) =>
                      setLibrarySearch(event.target.value)
                    }
                  />

                  <div className="courses-grid">
                    {filteredCourses.map((course) => {
                      const materialCount = studyMaterials.filter(
                        (material) => material.course === course.name
                      ).length;

                      return (
                        <div className="course-card" key={course.name}>
                          <span className="course-level">
                            {course.level}
                          </span>

                          <h3>{course.name}</h3>
                          <p>{course.title}</p>

                          <p
                            style={{
                              fontSize: "13px",
                              marginTop: "10px",
                            }}
                          >
                            {Math.min(
                              materialCount,
                              FREE_MATERIAL_LIMIT
                            )} free materials available
                          </p>

                          <p style={{ fontSize: "13px" }}>
                            3 premium materials included
                          </p>

                          <button
                            onClick={() => {
                              setSelectedLibraryCourse(course.name);
                              setSelectedMaterial(null);
                            }}
                          >
                            Open Course Library →
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {filteredCourses.length === 0 && (
                    <p className="empty-state">
                      No courses match your search.
                    </p>
                  )}
                </>
              ) : (
                <div>
                  <button
                    className="secondary-button"
                    onClick={() => {
                      setSelectedLibraryCourse(null);
                      setSelectedMaterial(null);
                    }}
                    style={{ marginBottom: "20px" }}
                  >
                    ← Back to All Courses
                  </button>

                  {!selectedMaterial ? (
                    <>
                      <div className="section-heading">
                        <span>STUDY MATERIALS</span>
                        <h2>{selectedLibraryCourse}</h2>
                        <p>
                          Two materials are free. Three additional materials are reserved for Premium subscribers.
                        </p>
                      </div>

                      {visibleMaterials.length === 0 && (
                        <div className="empty-state">
                          <h3>Study notes coming soon</h3>
                          <p>
                            We are preparing learning materials for this course. Please check back later.
                          </p>
                        </div>
                      )}

                      <div style={{ display: "grid", gap: "22px" }}>
                        {visibleMaterials.map((material) => (
                          <article
                            key={material.id}
                            className="cbt-container"
                            style={{ textAlign: "left" }}
                          >
                            <span className="course-level">
                              {material.type || "Free"}
                            </span>

                            <h2 style={{ marginTop: "15px" }}>
                              {material.title}
                            </h2>

                            <h3>{material.topic}</h3>
                            <p>{material.description}</p>

                            <button
                              className="primary-button"
                              style={{ marginTop: "18px" }}
                              onClick={() => openMaterial(material)}
                            >
                              Read Study Material →
                            </button>
                          </article>
                        ))}

                        {!isPremium &&
                          Array.from({
                            length: Math.max(
                              0,
                              PREMIUM_MATERIAL_LIMIT -
                                FREE_MATERIAL_LIMIT -
                                premiumMaterials.length
                            ),
                          }).map((_, index) => (
                            <article
                              className="cbt-container"
                              key={`locked-${index}`}
                              style={{
                                textAlign: "left",
                                border: "1px solid #dbe4f0",
                                background: "#f8faff",
                              }}
                            >
                              <span className="course-level">
                                🔒 PREMIUM
                              </span>

                              <h2 style={{ marginTop: "15px" }}>
                                Premium Study Material {index + 1}
                              </h2>

                              <p>
                                This additional learning material is reserved for Premium subscribers.
                              </p>

                              <strong
                                style={{
                                  display: "block",
                                  marginTop: "15px",
                                  color: "#64748b",
                                }}
                              >
                                🔒 Locked — ₦100 monthly subscription
                              </strong>

                              <button
                                className="primary-button"
                                style={{ marginTop: "14px" }}
                                disabled={paymentLoading}
                                onClick={handleSubscribe}
                              >
                                {paymentLoading
                                  ? "Please wait..."
                                  : "Subscribe Now – ₦100"}
                              </button>
                            </article>
                          ))}

                        {premiumMaterials.map((material) => (
                          <article
                            key={material.id}
                            className="cbt-container"
                            style={{ textAlign: "left" }}
                          >
                            <span className="course-level">
                              {isPremium
                                ? "PREMIUM ACCESS"
                                : "🔒 PREMIUM"}
                            </span>

                            <h2 style={{ marginTop: "15px" }}>
                              {material.title}
                            </h2>

                            <p>{material.description}</p>

                            <button
                              className="primary-button"
                              style={{ marginTop: "18px" }}
                              onClick={() =>
                                isPremium
                                  ? openMaterial(material)
                                  : handleSubscribe()
                              }
                              disabled={paymentLoading}
                            >
                              {isPremium
                                ? "Read Study Material →"
                                : paymentLoading
                                ? "Please wait..."
                                : "Unlock with Premium"}
                            </button>
                          </article>
                        ))}
                      </div>

                      {!isPremium && <PremiumPlanCard compact />}
                    </>
                  ) : (
                    <div>
                      <button
                        className="secondary-button"
                        onClick={backToLibraryCourse}
                        style={{ marginBottom: "20px" }}
                      >
                        ← Back to {selectedLibraryCourse} Materials
                      </button>

                      <article className="cbt-container">
                        <span className="course-level">
                          {selectedMaterial.type || "Study Material"}
                        </span>

                        <h2 style={{ marginTop: "15px" }}>
                          {selectedMaterial.title}
                        </h2>

                        <h3>{selectedMaterial.topic}</h3>
                        <p>{selectedMaterial.description}</p>

                        <div
                          style={{
                            marginTop: "22px",
                            padding: "20px",
                            background: "#f5f8ff",
                            borderRadius: "12px",
                            color: "#26354d",
                            lineHeight: "1.8",
                            whiteSpace: "pre-wrap",
                            overflowWrap: "anywhere",
                            textAlign: "left",
                          }}
                        >
                          {selectedMaterial.content}
                        </div>

                        {selectedMaterial.pdfUrl ? (
                          <a
                            href={selectedMaterial.pdfUrl}
                            download
                            className="primary-button"
                            style={{
                              display: "inline-block",
                              marginTop: "20px",
                              textDecoration: "none",
                            }}
                          >
                            Download PDF ↓
                          </a>
                        ) : (
                          <p
                            style={{
                              marginTop: "20px",
                              color: "#64748b",
                              fontSize: "14px",
                            }}
                          >
                            PDF version coming soon.
                          </p>
                        )}
                      </article>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}

        {/* TRCN PREPARATION — SEPARATE FROM UNIVERSITY COURSES */}
        {activePage === "TRCN Preparation" && (
          <section className="inner-page">
            <TRCN
              isPremium={Boolean(isPremium)}
              onSubscribe={handleSubscribe}
              paymentLoading={paymentLoading}
            />
          </section>
        )}

        {/* ACCOUNT */}
        {activePage === "Account" && (
          <section className="inner-page">
            {!user ? (
              <div style={{ padding: "20px 0" }}>
                <Auth
                  onAuth={handleAuthSuccess}
                  onCancel={() => navigate("Home")}
                />
              </div>
            ) : (
              <>
                <div className="page-heading">
                  <span>STUDENT ACCOUNT</span>
                  <h1>Welcome back, {studentName}! 👋</h1>
                  <p>
                    Manage your MENNOM STUDYHUB account and check your Premium subscription.
                  </p>
                </div>

                <div className="calculator-container">
                  <div className="calculator-heading">
                    <span className="course-level">
                      STUDENT PROFILE
                    </span>

                    <h2>{studentName}</h2>
                    <p>{user.email}</p>
                  </div>

                  <div
                    className="cbt-container"
                    style={{
                      marginTop: "20px",
                      textAlign: "left",
                    }}
                  >
                    <h2>Subscription Status</h2>

                    {subscriptionLoading ? (
                      <p>Checking your subscription...</p>
                    ) : subscriptionError ? (
                      <p className="wrong-answer">
                        {subscriptionError}
                      </p>
                    ) : isPremium ? (
                      <>
                        <h3 style={{ color: "#15803d" }}>
                          Premium subscription active
                        </h3>

                        <p>Your Premium access is active until:</p>

                        <strong>
                          {new Date(
                            subscription.current_period_end
                          ).toLocaleString()}
                        </strong>

                        <p style={{ marginTop: "12px" }}>
                          You have access to up to 100 CBT questions per session, all five study materials in every course, and the complete TRCN preparation section.
                        </p>
                      </>
                    ) : (
                      <>
                        <h3>Free Plan</h3>

                        <p>
                          You are currently using the free version of MENNOM STUDYHUB.
                        </p>

                        <p>
                          Premium costs ₦100 for 30 days and unlocks up to 100 CBT questions per session and all five materials in every course.
                        </p>

                        <p>
                          {subscription?.status === "expired"
                            ? "Your previous subscription has expired."
                            : "You do not currently have an active Premium subscription."}
                        </p>
                      </>
                    )}

                    <button
                      className="secondary-button"
                      onClick={refreshSubscription}
                      disabled={subscriptionLoading}
                      style={{ marginTop: "14px" }}
                    >
                      Refresh Subscription Status
                    </button>
                  </div>

                  <div
                    className="cbt-container"
                    style={{
                      marginTop: "20px",
                      textAlign: "left",
                    }}
                  >
                    <h2>Premium Plan</h2>
                    <h3>₦100 / 30 days</h3>

                    <p>
                      ✓ Up to 100 CBT questions per practice session
                    </p>

                    <p>
                      ✓ All five study materials in every course
                    </p>
                    <p>
                      ✓ Complete TRCN preparation: notes, practice questions and mock exams
                    </p>

                    <p>
                      ✓ Access expires automatically after 30 days unless renewed
                    </p>

                    {paymentMessage && (
                      <p
                        role="status"
                        style={{
                          marginTop: "15px",
                          color: paymentMessage.toLowerCase().includes("successful")
                            ? "#15803d"
                            : "#b45309",
                          fontWeight: 600,
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {paymentMessage}
                      </p>
                    )}

                    {subscriptionError && (
                      <p className="wrong-answer">
                        {subscriptionError}
                      </p>
                    )}

                    {!isPremium && (
                      <button
                        className="primary-button"
                        style={{ marginTop: "18px" }}
                        onClick={handleSubscribe}
                        disabled={paymentLoading}
                      >
                        {paymentLoading
                          ? "Please wait..."
                          : "Subscribe Now – ₦100"}
                      </button>
                    )}

                    {isPremium && (
                      <p
                        style={{
                          marginTop: "15px",
                          color: "#15803d",
                          fontWeight: 600,
                        }}
                      >
                        ✓ Your Premium access is active.
                      </p>
                    )}

                    <p
                      style={{
                        fontSize: "13px",
                        color: "#64748b",
                        marginTop: "15px",
                      }}
                    >
                      Secure payment powered by Paystack.
                    </p>
                  </div>

                  {/* MANUAL VERIFICATION FOR EXISTING REFERENCES */}
                  <div
                    className="cbt-container"
                    style={{
                      marginTop: "20px",
                      textAlign: "left",
                    }}
                  >
                    <h2>Payment Verification</h2>

                    <p>
                      If you have already made a payment but Premium is not active,
                      you can retry verification using your payment reference.
                    </p>

                    <button
                      className="secondary-button"
                      style={{
                        marginTop: "10px",
                        display: "block",
                      }}
                      disabled={paymentLoading}
                      onClick={() =>
                        retryPaymentVerification(
                          "MENNOM_974d4649-da94-4bbc-a2d9-6341bec40a07"
                        )
                      }
                    >
                      Check First Existing Payment
                    </button>

                    <button
                      className="secondary-button"
                      style={{
                        marginTop: "10px",
                        display: "block",
                      }}
                      disabled={paymentLoading}
                      onClick={() =>
                        retryPaymentVerification(
                          "MENNOM_716845a7-40d4-4cfd-bd62-73d8eff59a3b"
                        )
                      }
                    >
                      Check Second Existing Payment
                    </button>

                    {paymentMessage && (
                      <p
                        role="status"
                        style={{
                          marginTop: "15px",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {paymentMessage}
                      </p>
                    )}
                  </div>

                  <button
                    className="primary-button"
                    style={{ marginTop: "22px" }}
                    onClick={handleLogout}
                  >
                    Log Out
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <h2>MENNOM STUDYHUB</h2>
          <p>Your partner in academic excellence.</p>

          <div className="footer-links">
            {[
              "Home",
              "CBT Practice",
              "GPA Calculator",
              "Study Planner",
              "Library",
              "TRCN Preparation",
              "Account",
            ].map((page) => (
              <button
                key={page}
                onClick={() => navigate(page)}
              >
                {page}
              </button>
            ))}
          </div>

          <small>
            © {new Date().getFullYear()} MENNOM STUDYHUB. All rights reserved.
          </small>
        </div>
      </footer>
    </div>
  );
}

export default App;
