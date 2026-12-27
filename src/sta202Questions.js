const sta202Questions = [
  {
    question: "What is the primary purpose of statistics?",
    options: ["To collect, organize, analyze and interpret data", "To prove every scientific theory", "To eliminate all experimental errors", "To replace mathematical reasoning"],
    answer: 0,
    explanation: "Statistics provides methods for collecting, organizing, analyzing and interpreting data."
  },
  {
    question: "Which branch of statistics deals with summarizing and presenting data?",
    options: ["Inferential statistics", "Descriptive statistics", "Theoretical statistics", "Predictive statistics"],
    answer: 1,
    explanation: "Descriptive statistics summarizes data using tables, graphs and numerical measures."
  },
  {
    question: "Which branch uses sample information to draw conclusions about a population?",
    options: ["Descriptive statistics", "Applied mathematics", "Inferential statistics", "Pure arithmetic"],
    answer: 2,
    explanation: "Inferential statistics uses sample data to estimate population characteristics or test hypotheses."
  },
  {
    question: "The complete collection of individuals under investigation is called the:",
    options: ["Sample", "Population", "Variable", "Frequency"],
    answer: 1,
    explanation: "A population consists of all individuals or observations relevant to a study."
  },
  {
    question: "A subset selected from a population is called a:",
    options: ["Parameter", "Census", "Sample", "Class interval"],
    answer: 2,
    explanation: "A sample is a portion of a population selected for study."
  },
  {
    question: "A numerical measure describing a population is called a:",
    options: ["Statistic", "Parameter", "Frequency", "Observation"],
    answer: 1,
    explanation: "A parameter describes a population, while a statistic describes a sample."
  },
  {
    question: "Which is an example of a discrete variable?",
    options: ["Height of students", "Mass of a stone", "Number of laboratory accidents", "Temperature of water"],
    answer: 2,
    explanation: "The number of accidents is countable and takes distinct whole-number values."
  },
  {
    question: "Which is a continuous variable?",
    options: ["Number of cars", "Number of students", "Number of defective bulbs", "Length of a metal rod"],
    answer: 3,
    explanation: "Length can take any value within a range, depending on measurement precision."
  },
  {
    question: "Which measurement scale has a true zero and equal intervals?",
    options: ["Nominal", "Ordinal", "Interval", "Ratio"],
    answer: 3,
    explanation: "The ratio scale has equal intervals and an absolute zero."
  },
  {
    question: "Gender classification is commonly measured on which scale?",
    options: ["Nominal", "Ordinal", "Interval", "Ratio"],
    answer: 0,
    explanation: "Nominal measurement classifies observations into categories without a natural order."
  },
  {
    question: "The arithmetic mean is obtained by:",
    options: ["Multiplying all observations", "Adding observations and dividing by their number", "Selecting the middle observation", "Subtracting the smallest from the largest"],
    answer: 1,
    explanation: "The arithmetic mean is the sum of observations divided by their number."
  },
  {
    question: "Find the mean of 4, 6, 8, 10 and 12.",
    options: ["6", "7", "8", "10"],
    answer: 2,
    explanation: "Mean = (4 + 6 + 8 + 10 + 12) / 5 = 8."
  },
  {
    question: "Find the median of 3, 5, 7, 9 and 11.",
    options: ["5", "7", "8", "9"],
    answer: 1,
    explanation: "The median is the middle observation in an ordered dataset."
  },
  {
    question: "Find the median of 2, 4, 6 and 8.",
    options: ["4", "5", "6", "7"],
    answer: 1,
    explanation: "Median = (4 + 6) / 2 = 5."
  },
  {
    question: "The mode of a dataset is the value that:",
    options: ["Occurs most frequently", "Occurs least frequently", "Is always the largest", "Is always the average"],
    answer: 0,
    explanation: "The mode is the observation with the highest frequency."
  },
  {
    question: "Find the mode of 2, 3, 3, 4, 5, 3 and 6.",
    options: ["2", "3", "4", "5"],
    answer: 1,
    explanation: "The value 3 occurs more frequently than the other values."
  },
  {
    question: "The range of a dataset is calculated as:",
    options: ["Maximum + minimum", "Maximum - minimum", "Mean - median", "Maximum / minimum"],
    answer: 1,
    explanation: "Range is the difference between the largest and smallest observations."
  },
  {
    question: "Find the range of 12, 18, 20, 25 and 30.",
    options: ["12", "15", "18", "30"],
    answer: 2,
    explanation: "Range = 30 - 12 = 18."
  },
  {
    question: "Which measure of central tendency is most affected by extreme values?",
    options: ["Median", "Mode", "Arithmetic mean", "Quartile"],
    answer: 2,
    explanation: "Extreme observations can substantially affect the arithmetic mean."
  },
  {
    question: "Which measure is generally preferred when a dataset contains extreme outliers?",
    options: ["Arithmetic mean", "Median", "Range", "Variance"],
    answer: 1,
    explanation: "The median is resistant to extreme values."
  },
  {
    question: "The sum of deviations from the arithmetic mean is:",
    options: ["Always zero", "Always one", "Always positive", "Always negative"],
    answer: 0,
    explanation: "The algebraic sum of deviations from the arithmetic mean is zero."
  },
  {
    question: "Variance measures the:",
    options: ["Central position of observations", "Spread of observations around the mean", "Most frequent observation", "Number of observations"],
    answer: 1,
    explanation: "Variance measures the average squared deviation from the mean."
  },
  {
    question: "The positive square root of variance is called the:",
    options: ["Range", "Mean deviation", "Standard deviation", "Coefficient of variation"],
    answer: 2,
    explanation: "Standard deviation is the square root of variance."
  },
  {
    question: "If the variance is 25, the standard deviation is:",
    options: ["3", "5", "10", "25"],
    answer: 1,
    explanation: "Standard deviation = √25 = 5."
  },
  {
    question: "If every observation is identical, the standard deviation is:",
    options: ["Zero", "One", "Equal to the mean", "Undefined"],
    answer: 0,
    explanation: "There is no variation when all observations have the same value."
  },
  {
    question: "Which is the population variance formula?",
    options: ["Σ(x - μ)² / N", "Σ(x - x̄) / n", "Σx / N", "Σ(x - μ) / N"],
    answer: 0,
    explanation: "Population variance is the sum of squared deviations from the population mean divided by population size."
  },
  {
    question: "The usual unbiased sample variance uses which denominator?",
    options: ["n", "n + 1", "n - 1", "2n"],
    answer: 2,
    explanation: "Sample variance uses n - 1 degrees of freedom."
  },
  {
    question: "A small standard deviation indicates that:",
    options: ["Observations are widely spread", "Observations are close to the mean", "The mean is zero", "The sample is biased"],
    answer: 1,
    explanation: "A small standard deviation indicates observations are relatively close to their mean."
  },
  {
    question: "The coefficient of variation is calculated as:",
    options: ["Mean divided by standard deviation", "Standard deviation divided by mean multiplied by 100", "Variance multiplied by mean", "Range divided by sample size"],
    answer: 1,
    explanation: "CV = (standard deviation / mean) × 100%."
  },
  {
    question: "Which measure is useful for comparing relative variability between datasets with different units?",
    options: ["Range", "Variance", "Coefficient of variation", "Median"],
    answer: 2,
    explanation: "The coefficient of variation is dimensionless and compares relative dispersion."
  },
  {
    question: "A frequency distribution is used to:",
    options: ["Arrange data according to frequencies", "Calculate only the median", "Remove all errors", "Change continuous data into qualitative data"],
    answer: 0,
    explanation: "A frequency distribution organizes observations into values or classes with corresponding frequencies."
  },
  {
    question: "The frequency of a class refers to:",
    options: ["Its midpoint", "The number of observations in the class", "Its upper boundary", "Its class width"],
    answer: 1,
    explanation: "Class frequency is the number of observations falling within that class."
  },
  {
    question: "The midpoint of a class interval is calculated by:",
    options: ["Adding its limits and dividing by two", "Subtracting the lower limit from the upper limit", "Multiplying both limits", "Dividing the upper limit by the lower limit"],
    answer: 0,
    explanation: "Class midpoint = (lower class limit + upper class limit) / 2."
  },
  {
    question: "The class width of the interval 20–29, using continuous boundaries, is:",
    options: ["9", "10", "19", "29"],
    answer: 1,
    explanation: "The continuous boundaries are 19.5 and 29.5, giving a width of 10."
  },
  {
    question: "A histogram is most appropriate for displaying:",
    options: ["Continuous frequency distributions", "Names of students", "Unordered categories only", "Written explanations"],
    answer: 0,
    explanation: "Histograms display frequency distributions of continuous numerical data."
  },
  {
    question: "In a histogram, adjacent rectangles normally:",
    options: ["Have large gaps", "Touch one another", "Have different colours only", "Represent different populations"],
    answer: 1,
    explanation: "Adjacent bars touch because class intervals represent continuous data."
  },
  {
    question: "A bar chart is particularly suitable for:",
    options: ["Categorical data", "Continuous measurements only", "Calculating variance", "Finding standard deviation"],
    answer: 0,
    explanation: "Bar charts compare values across separate categories."
  },
  {
    question: "A cumulative frequency distribution gives:",
    options: ["The running total of frequencies", "Only the highest frequency", "The mean of each class", "The product of class limits"],
    answer: 0,
    explanation: "Cumulative frequency is obtained by successively adding class frequencies."
  },
  {
    question: "A frequency polygon is constructed by joining:",
    options: ["Class boundaries", "Class midpoints plotted against frequencies", "Only the largest observations", "The upper limits of classes"],
    answer: 1,
    explanation: "A frequency polygon connects points representing class midpoints and their frequencies."
  },
  {
    question: "A pie chart represents data using:",
    options: ["Rectangles", "Lines", "Sectors of a circle", "Frequency curves"],
    answer: 2,
    explanation: "A pie chart divides a circle into sectors proportional to category frequencies."
  },
  {
    question: "What is the total angle in a complete pie chart?",
    options: ["90°", "180°", "270°", "360°"],
    answer: 3,
    explanation: "A complete circle contains 360 degrees."
  },
  {
    question: "Probability is a numerical measure of:",
    options: ["The certainty of every event", "The likelihood of an event occurring", "The size of a population", "The spread of observations"],
    answer: 1,
    explanation: "Probability measures how likely an event is to occur."
  },
  {
    question: "The probability of an impossible event is:",
    options: ["0", "0.5", "1", "2"],
    answer: 0,
    explanation: "An impossible event has probability zero."
  },
  {
    question: "The probability of a certain event is:",
    options: ["0", "0.25", "0.5", "1"],
    answer: 3,
    explanation: "A certain event has probability one."
  },
  {
    question: "If P(A) = 0.35, what is P(A complement)?",
    options: ["0.35", "0.50", "0.65", "1.35"],
    answer: 2,
    explanation: "P(A complement) = 1 - 0.35 = 0.65."
  },
  {
    question: "A fair die is rolled once. What is the probability of obtaining a 4?",
    options: ["1/2", "1/3", "1/4", "1/6"],
    answer: 3,
    explanation: "There is one favourable outcome among six equally likely outcomes."
  },
  {
    question: "Two fair coins are tossed. What is the probability of obtaining two heads?",
    options: ["1/2", "1/4", "3/4", "1/8"],
    answer: 1,
    explanation: "The possible outcomes are HH, HT, TH and TT. Only HH gives two heads."
  },
  {
    question: "Two events are mutually exclusive if:",
    options: ["They always occur together", "They cannot occur together", "They are independent", "Their probabilities are equal"],
    answer: 1,
    explanation: "Mutually exclusive events have no common outcomes."
  },
  {
    question: "For mutually exclusive events A and B, P(A ∩ B) equals:",
    options: ["1", "P(A) + P(B)", "0", "P(A)P(B)"],
    answer: 2,
    explanation: "Mutually exclusive events cannot occur simultaneously."
  },
  {
    question: "Two events are independent when:",
    options: ["The occurrence of one does not change the probability of the other", "They cannot occur together", "They have equal probabilities", "Their union is impossible"],
    answer: 0,
    explanation: "Independence means the occurrence of one event does not affect the probability of the other."
  },
  {
    question: "For independent events A and B, the probability of both occurring is:",
    options: ["P(A) + P(B)", "P(A) - P(B)", "P(A)P(B)", "P(A) / P(B)"],
    answer: 2,
    explanation: "For independent events, P(A ∩ B) = P(A)P(B)."
  },
  {
    question: "The addition rule of probability for any two events is:",
    options: ["P(A ∪ B) = P(A) + P(B) - P(A ∩ B)", "P(A ∪ B) = P(A)P(B)", "P(A ∪ B) = P(A) - P(B)", "P(A ∪ B) = P(A ∩ B)"],
    answer: 0,
    explanation: "The intersection is subtracted to avoid counting common outcomes twice."
  },
  {
    question: "Conditional probability P(A|B) is given by:",
    options: ["P(A ∩ B) / P(B)", "P(A) + P(B)", "P(A)P(B)", "P(B) / P(A ∩ B)"],
    answer: 0,
    explanation: "Provided P(B) is greater than zero, P(A|B) = P(A ∩ B) / P(B)."
  },
  {
    question: "A random variable is:",
    options: ["A fixed constant", "A numerical function defined on outcomes of a random experiment", "A measurement instrument", "A population parameter"],
    answer: 1,
    explanation: "A random variable assigns numerical values to outcomes of a random experiment."
  },
  {
    question: "A discrete random variable takes:",
    options: ["Only uncountably many values", "Countable distinct values", "Every possible real value", "Only negative values"],
    answer: 1,
    explanation: "Discrete random variables take countable values."
  },
  {
    question: "A continuous random variable can take:",
    options: ["Only whole numbers", "Only positive integers", "Any value within an interval", "Exactly two values"],
    answer: 2,
    explanation: "Continuous random variables can take any value in a specified interval."
  },
  {
    question: "The sum of all probabilities in a probability distribution must equal:",
    options: ["0", "0.5", "1", "100"],
    answer: 2,
    explanation: "The total probability across all possible outcomes is one."
  },
  {
    question: "The expected value of a discrete random variable X is:",
    options: ["ΣxP(x)", "ΣP(x)", "Σx / P(x)", "Σx²"],
    answer: 0,
    explanation: "Expected value is the sum of each possible value multiplied by its probability."
  },
  {
    question: "A binomial distribution applies when there are:",
    options: ["Unlimited different outcomes per trial", "A fixed number of independent trials with two outcomes", "Dependent trials only", "Continuous observations only"],
    answer: 1,
    explanation: "The binomial model assumes a fixed number of independent trials, each with success or failure."
  },
  {
    question: "Which is the binomial probability formula?",
    options: ["P(X = x) = nCx p^x(1-p)^(n-x)", "P(X = x) = μ + σ", "P(X = x) = np", "P(X = x) = e^x"],
    answer: 0,
    explanation: "The binomial formula gives the probability of exactly x successes in n trials."
  },
  {
    question: "For a binomial distribution, the mean is:",
    options: ["np", "nq", "p/q", "npq"],
    answer: 0,
    explanation: "The mean of a binomial distribution is μ = np."
  },
  {
    question: "For a binomial distribution, the variance is:",
    options: ["np", "npq", "n²p", "p + q"],
    answer: 1,
    explanation: "The variance is npq, where q = 1 - p."
  },
  {
    question: "If n = 10 and p = 0.3, the binomial mean is:",
    options: ["2", "3", "5", "7"],
    answer: 1,
    explanation: "Mean = np = 10 × 0.3 = 3."
  },
  {
    question: "If p = 0.4, what is q in a binomial distribution?",
    options: ["0.2", "0.4", "0.6", "1.4"],
    answer: 2,
    explanation: "q = 1 - p = 1 - 0.4 = 0.6."
  },
  {
    question: "The Poisson distribution is commonly used to model:",
    options: ["The number of events occurring in a fixed interval", "The height of students", "Only normally distributed measurements", "The exact value of a population mean"],
    answer: 0,
    explanation: "The Poisson distribution models counts of events within a fixed time, area or space interval."
  },
  {
    question: "For a Poisson distribution, the mean and variance are:",
    options: ["Always different", "Both equal to λ", "Both equal to zero", "Equal to λ²"],
    answer: 1,
    explanation: "A Poisson distribution has both mean and variance equal to λ."
  },
  {
    question: "The normal distribution is:",
    options: ["Always negatively skewed", "Symmetrical and bell-shaped", "Always uniform", "A discrete distribution"],
    answer: 1,
    explanation: "The normal distribution is a continuous, symmetrical, bell-shaped distribution."
  },
  {
    question: "In a normal distribution, the mean, median and mode are:",
    options: ["All different", "Equal", "Always zero", "Undefined"],
    answer: 1,
    explanation: "For a normal distribution, the mean, median and mode coincide at the centre."
  },
  {
    question: "The total area under a normal probability curve is:",
    options: ["0.25", "0.5", "1", "2"],
    answer: 2,
    explanation: "The total area under a probability density curve is one."
  },
  {
    question: "The standard normal distribution has mean and standard deviation:",
    options: ["0 and 1", "1 and 0", "1 and 1", "0 and 0"],
    answer: 0,
    explanation: "The standard normal variable Z has mean zero and standard deviation one."
  },
  {
    question: "The standard score or z-score is calculated as:",
    options: ["(x - μ) / σ", "(x + μ) / σ", "μ / x", "σ / (x - μ)"],
    answer: 0,
    explanation: "The z-score measures how many standard deviations an observation is from the mean."
  },
  {
    question: "If x = 70, μ = 60 and σ = 5, the z-score is:",
    options: ["1", "2", "3", "5"],
    answer: 1,
    explanation: "z = (70 - 60) / 5 = 2."
  },
  {
    question: "Approximately what percentage of observations lies within one standard deviation of the mean in a normal distribution?",
    options: ["50%", "68%", "95%", "99.7%"],
    answer: 1,
    explanation: "Approximately 68% of normal observations lie within one standard deviation."
  },
  {
    question: "Approximately what percentage of observations lies within two standard deviations of the mean?",
    options: ["68%", "90%", "95%", "99.7%"],
    answer: 2,
    explanation: "Approximately 95% of normal observations lie within two standard deviations."
  },
  {
    question: "Approximately what percentage of observations lies within three standard deviations of the mean?",
    options: ["68%", "90%", "95%", "99.7%"],
    answer: 3,
    explanation: "Approximately 99.7% of normal observations lie within three standard deviations."
  },
  {
    question: "Sampling is the process of:",
    options: ["Studying every member of a population", "Selecting a subset of a population for study", "Changing data into percentages", "Removing observations"],
    answer: 1,
    explanation: "Sampling involves selecting a subset of a population to obtain information about the whole."
  },
  {
    question: "In simple random sampling:",
    options: ["Only the largest units are selected", "Every population member has an equal chance of selection", "Selection depends entirely on convenience", "Only volunteers are selected"],
    answer: 1,
    explanation: "Simple random sampling gives every population member an equal chance of being selected."
  },
  {
    question: "Stratified sampling involves:",
    options: ["Dividing the population into groups and sampling from each", "Selecting only one individual", "Choosing the easiest respondents", "Sampling without a population list"],
    answer: 0,
    explanation: "Stratified sampling divides the population into strata and selects samples from each stratum."
  },
  {
    question: "Systematic sampling involves selecting:",
    options: ["Every kth unit after a random start", "Only the first units", "Only the largest units", "Every unit in the population"],
    answer: 0,
    explanation: "Systematic sampling selects units at fixed intervals after choosing a starting point."
  },
  {
    question: "Cluster sampling involves:",
    options: ["Selecting entire groups or clusters", "Selecting only extreme observations", "Using only laboratory measurements", "Arranging data by size"],
    answer: 0,
    explanation: "Cluster sampling selects groups of population members rather than sampling individuals directly."
  },
  {
    question: "A sampling error occurs because:",
    options: ["A sample rather than the entire population is observed", "All measurements are exact", "The population is always small", "The mean is always zero"],
    answer: 0,
    explanation: "Sampling error is the difference between a sample estimate and its population value due to sampling variation."
  },
  {
    question: "A census is an investigation that covers:",
    options: ["Only a random sample", "Every member of the population", "Only selected groups", "Only numerical variables"],
    answer: 1,
    explanation: "A census collects information from every member of the target population."
  },
  {
    question: "A point estimate is:",
    options: ["A single numerical value used to estimate a population parameter", "A range of possible values", "A graphical presentation", "A sampling method"],
    answer: 0,
    explanation: "A point estimate uses one sample statistic to estimate an unknown population parameter."
  },
  {
    question: "A confidence interval provides:",
    options: ["A range of plausible values for a population parameter", "The exact population value in every case", "Only the sample size", "A measure of skewness"],
    answer: 0,
    explanation: "A confidence interval gives a range of values constructed using sample data and a specified confidence procedure."
  },
  {
    question: "A 95% confidence level means that:",
    options: ["95% of sample observations are correct", "The method captures the true parameter in about 95% of repeated samples", "The population mean must be 95", "There is no sampling error"],
    answer: 1,
    explanation: "Approximately 95% of intervals constructed by a 95% confidence procedure would contain the fixed population parameter over repeated sampling."
  },
  {
    question: "A null hypothesis is commonly denoted by:",
    options: ["H₁", "H₀", "X̄", "σ"],
    answer: 1,
    explanation: "The null hypothesis is conventionally written as H₀."
  },
  {
    question: "The alternative hypothesis is commonly denoted by:",
    options: ["H₀", "H₁", "μ", "n"],
    answer: 1,
    explanation: "The alternative hypothesis is commonly written as H₁ or Ha."
  },
  {
    question: "The significance level of a hypothesis test is usually denoted by:",
    options: ["β", "μ", "α", "σ"],
    answer: 2,
    explanation: "Alpha (α) is the chosen probability of a Type I error."
  },
  {
    question: "A Type I error occurs when a researcher:",
    options: ["Fails to reject a false null hypothesis", "Rejects a true null hypothesis", "Accepts every alternative hypothesis", "Uses a large sample"],
    answer: 1,
    explanation: "A Type I error occurs when a true null hypothesis is incorrectly rejected."
  },
  {
    question: "A Type II error occurs when a researcher:",
    options: ["Rejects a true null hypothesis", "Fails to reject a false null hypothesis", "Rejects every hypothesis", "Uses a significance level of zero"],
    answer: 1,
    explanation: "A Type II error occurs when a false null hypothesis is not rejected."
  },
  {
    question: "The p-value is:",
    options: ["The probability of the observed data or more extreme results under the null hypothesis", "The probability that the null hypothesis is true", "The sample mean", "The population variance"],
    answer: 0,
    explanation: "The p-value measures how unusual the observed result would be if the null hypothesis were true."
  },
  {
    question: "If the p-value is less than the significance level α, the usual decision is to:",
    options: ["Reject the null hypothesis", "Accept the null hypothesis as certainly true", "Increase the sample mean", "Ignore the test"],
    answer: 0,
    explanation: "A p-value below α provides sufficient evidence to reject the null hypothesis under the chosen test procedure."
  },
  {
    question: "The t-test is particularly useful when:",
    options: ["The population standard deviation is unknown and a normal-model assumption is appropriate", "The data are always categorical", "The sample contains no observations", "Only percentages are available"],
    answer: 0,
    explanation: "The t-test is commonly used for inference about means when the population standard deviation is unknown."
  },
  {
    question: "The chi-square test is commonly used to analyze:",
    options: ["Categorical frequency data", "Only continuous temperature data", "Only sample means", "Vector quantities"],
    answer: 0,
    explanation: "Chi-square procedures are commonly used for categorical frequency data."
  },
  {
    question: "Correlation measures the:",
    options: ["Strength and direction of association between variables", "Difference between two medians only", "Total number of observations", "Probability of an impossible event"],
    answer: 0,
    explanation: "Correlation measures the strength and direction of association between two variables."
  },
  {
    question: "The Pearson correlation coefficient ranges from:",
    options: ["0 to 1", "-1 to +1", "-10 to +10", "0 to 100"],
    answer: 1,
    explanation: "Pearson's correlation coefficient lies between -1 and +1."
  },
  {
    question: "A correlation coefficient of +1 indicates:",
    options: ["Perfect positive linear correlation", "Perfect negative linear correlation", "No linear correlation", "Weak correlation"],
    answer: 0,
    explanation: "A value of +1 indicates a perfect positive linear relationship."
  },
  {
    question: "A correlation coefficient of -1 indicates:",
    options: ["No relationship", "Perfect positive correlation", "Perfect negative linear correlation", "A nonlinear relationship only"],
    answer: 2,
    explanation: "A value of -1 indicates a perfect negative linear relationship."
  },
  {
    question: "A correlation coefficient close to zero generally indicates:",
    options: ["A weak or absent linear association", "A perfect positive relationship", "A perfect negative relationship", "Identical variables"],
    answer: 0,
    explanation: "A coefficient close to zero indicates little or no linear association, although a nonlinear relationship may still exist."
  },
  {
    question: "Which statement about correlation and causation is correct?",
    options: ["Correlation always proves causation", "Correlation does not necessarily imply causation", "Causation is impossible to study", "A negative correlation proves causation"],
    answer: 1,
    explanation: "Two variables can be associated without one directly causing the other."
  },
  {
    question: "Regression analysis is mainly used to:",
    options: ["Model relationships and predict a response variable", "Find only the mode", "Count categorical observations", "Remove every outlier"],
    answer: 0,
    explanation: "Regression models the relationship between a response variable and one or more explanatory variables."
  },
  {
    question: "In simple linear regression, the equation is commonly written as:",
    options: ["Y = a + bX", "Y = ab + X²", "X = Y² + a", "Y = a / X"],
    answer: 0,
    explanation: "The simple linear regression model is commonly expressed as Y = a + bX."
  },
  {
    question: "In the regression equation Y = a + bX, b represents the:",
    options: ["Intercept", "Slope", "Residual", "Sample size"],
    answer: 1,
    explanation: "The slope b measures the expected change in Y for a one-unit increase in X."
  },
  {
    question: "In the equation Y = a + bX, a represents the:",
    options: ["Slope", "Correlation coefficient", "Intercept", "Variance"],
    answer: 2,
    explanation: "The intercept a is the predicted value of Y when X equals zero."
  },
  {
    question: "A residual in regression analysis is the difference between:",
    options: ["Observed and predicted values", "Mean and median", "Maximum and minimum", "Two sample sizes"],
    answer: 0,
    explanation: "A residual is the observed response minus the predicted response."
  },
  {
    question: "The least squares method chooses regression coefficients to minimize the:",
    options: ["Sum of squared residuals", "Sum of all observations", "Number of independent variables", "Maximum observation"],
    answer: 0,
    explanation: "Ordinary least squares estimates coefficients by minimizing the sum of squared residuals."
  },
  {
    question: "In simple linear regression, R-squared represents:",
    options: ["The proportion of variation in the response explained by the model", "The sample size", "The standard error of the mean", "The number of observations below zero"],
    answer: 0,
    explanation: "R-squared measures the proportion of variation in the response variable explained by the fitted regression model."
  },
  {
    question: "Which measure describes the asymmetry of a probability distribution?",
    options: ["Kurtosis", "Skewness", "Variance", "Range"],
    answer: 1,
    explanation: "Skewness measures the degree and direction of asymmetry in a distribution."
  },
  {
    question: "A positively skewed distribution generally has:",
    options: ["A longer tail to the right", "A longer tail to the left", "Equal tails and perfect symmetry", "No variation"],
    answer: 0,
    explanation: "Positive skewness indicates a distribution with a longer right-hand tail."
  },
  {
    question: "A negatively skewed distribution generally has:",
    options: ["A longer tail to the right", "A longer tail to the left", "No tail", "A uniform shape"],
    answer: 1,
    explanation: "Negative skewness indicates a distribution with a longer left-hand tail."
  },
  {
    question: "Kurtosis describes the:",
    options: ["Shape of a distribution, especially its tail heaviness", "Number of observations", "Arithmetic average", "Difference between two means"],
    answer: 0,
    explanation: "Kurtosis describes aspects of distribution shape, especially tail heaviness relative to a normal distribution."
  },
  {
    question: "An outlier is an observation that:",
    options: ["Is unusually distant from the other observations", "Always equals the mean", "Occurs most frequently", "Must be incorrect"],
    answer: 0,
    explanation: "An outlier is an unusually extreme observation. It may be genuine or may result from measurement or recording error."
  },
  {
    question: "The interquartile range is calculated as:",
    options: ["Q3 - Q1", "Q1 + Q3", "Q2 - Q1", "Maximum - minimum"],
    answer: 0,
    explanation: "The interquartile range measures the spread of the middle 50% of observations."
  },
  {
    question: "The second quartile (Q2) is equivalent to the:",
    options: ["Mode", "Median", "Range", "Standard deviation"],
    answer: 1,
    explanation: "The second quartile is the median."
  },
  {
    question: "The first quartile (Q1) is the value below which approximately what percentage of observations lie?",
    options: ["10%", "25%", "50%", "75%"],
    answer: 1,
    explanation: "The first quartile is the 25th percentile."
  },
  {
    question: "The third quartile (Q3) is the value below which approximately what percentage of observations lie?",
    options: ["25%", "40%", "50%", "75%"],
    answer: 3,
    explanation: "The third quartile is the 75th percentile."
  },
  {
    question: "Which is an important application of statistics in engineering?",
    options: ["Quality control and process improvement", "Replacing all physical laws", "Eliminating the need for experiments", "Guaranteeing zero production costs"],
    answer: 0,
    explanation: "Statistics helps engineers monitor processes, evaluate reliability and improve product quality."
  },
  {
    question: "Statistical quality control is used to:",
    options: ["Monitor and maintain the quality of a process", "Increase defects deliberately", "Avoid collecting production data", "Remove all workers from production"],
    answer: 0,
    explanation: "Statistical quality control uses statistical methods to monitor process performance and identify unusual variation."
  },
  {
    question: "A control chart is primarily used to:",
    options: ["Monitor process variation over time", "Calculate the area of a circle", "Determine chemical formulas", "Display only population names"],
    answer: 0,
    explanation: "Control charts track process measurements over time to identify unusual changes."
  },
  {
    question: "The central line of a basic process control chart commonly represents the:",
    options: ["Process average", "Largest observation", "Smallest observation", "Sample range only"],
    answer: 0,
    explanation: "The central line commonly represents the process mean or another appropriate process centre."
  },
  {
    question: "In experimental science, replication means:",
    options: ["Repeating experimental conditions or measurements", "Changing all variables simultaneously", "Ignoring previous results", "Removing control groups"],
    answer: 0,
    explanation: "Replication provides repeated observations that help estimate experimental variability."
  },
  {
    question: "Randomization in experimental design helps to:",
    options: ["Reduce systematic bias in treatment assignment", "Guarantee identical results", "Eliminate all measurement errors", "Increase the population size"],
    answer: 0,
    explanation: "Randomization helps balance unknown or uncontrolled factors across experimental groups."
  },
  {
    question: "A confounding variable is one that:",
    options: ["Distorts the apparent relationship between explanatory and response variables", "Is always the response variable", "Has no possible effect on a study", "Must be measured in percentages"],
    answer: 0,
    explanation: "A confounder can distort an observed relationship between an explanatory factor and an outcome."
  },
  {
    question: "Measurement accuracy refers to:",
    options: ["Closeness of a measurement to the true or accepted value", "Closeness of repeated measurements to one another only", "The number of measurements taken", "The speed of an instrument"],
    answer: 0,
    explanation: "Accuracy describes how close a measured value is to the true or accepted reference value."
  },
  {
    question: "Measurement precision refers to:",
    options: ["Closeness of repeated measurements to one another", "Closeness to an unknown population mean only", "The absence of all systematic errors", "The size of the instrument"],
    answer: 0,
    explanation: "Precision describes the agreement or repeatability of repeated measurements."
  },
  {
    question: "A systematic error is one that:",
    options: ["Produces a consistent bias in measurements", "Changes randomly in every direction only", "Always cancels out", "Occurs only in large populations"],
    answer: 0,
    explanation: "Systematic error shifts measurements in a consistent direction or according to a consistent pattern."
  },
  {
    question: "Random error is characterized by:",
    options: ["Unpredictable variation in measurements", "A constant instrument bias only", "An exact correction factor", "A fixed population size"],
    answer: 0,
    explanation: "Random errors produce unpredictable fluctuations around the underlying value."
  },
  {
    question: "Which best describes a parameter?",
    options: ["A numerical characteristic of a population", "A numerical characteristic of a sample only", "A type of graph", "A method of random selection"],
    answer: 0,
    explanation: "A parameter is a numerical summary of a population, such as its mean or variance."
  },
  {
    question: "The law of large numbers states that, under suitable conditions, the sample mean tends to:",
    options: ["Move closer to the population mean as sample size increases", "Become zero as sample size increases", "Equal the sample maximum", "Increase without limit"],
    answer: 0,
    explanation: "The sample average converges toward the expected value as the number of observations grows."
  },
  {
    question: "The central limit theorem explains why:",
    options: ["The sampling distribution of the sample mean tends toward normality under suitable conditions", "Every population is normally distributed", "Every sample has zero variance", "All variables are independent"],
    answer: 0,
    explanation: "Under suitable conditions, the standardized sampling distribution of the sample mean approaches a normal distribution as sample size increases."
  },
  {
    question: "The standard error of the sample mean, when the population standard deviation is known, is:",
    options: ["σ / √n", "σ × n", "σ / n²", "n / σ"],
    answer: 0,
    explanation: "The standard error is σ divided by the square root of the sample size."
  },
  {
    question: "If σ = 12 and n = 36, the standard error of the sample mean is:",
    options: ["1", "2", "3", "6"],
    answer: 1,
    explanation: "SE = 12 / √36 = 12 / 6 = 2."
  },
  {
    question: "When sample size increases, the standard error of the sample mean generally:",
    options: ["Increases", "Decreases", "Remains infinite", "Always becomes zero"],
    answer: 1,
    explanation: "The standard error decreases as sample size increases because it is inversely proportional to √n."
  },
  {
    question: "Degrees of freedom describe:",
    options: ["The number of independent pieces of information available for estimating a parameter", "The number of population members only", "The maximum value in a dataset", "The number of class intervals"],
    answer: 0,
    explanation: "Degrees of freedom represent the number of independent values available after accounting for estimated constraints."
  },
  {
    question: "For a one-sample t-test with n observations, the degrees of freedom are:",
    options: ["n", "n + 1", "n - 1", "2n"],
    answer: 2,
    explanation: "The one-sample t-test uses n - 1 degrees of freedom."
  },
  {
    question: "Which statistical method is commonly used to compare the means of more than two groups?",
    options: ["ANOVA", "Pie chart", "Mode", "Simple frequency count"],
    answer: 0,
    explanation: "Analysis of variance (ANOVA) tests whether statistically significant differences exist among multiple group means."
  },
  {
    question: "The F-statistic in a one-way ANOVA is based on the ratio of:",
    options: ["Between-group variation to within-group variation", "Mean to median", "Range to sample size", "Maximum to minimum"],
    answer: 0,
    explanation: "The ANOVA F-statistic compares variation between groups with variation within groups."
  },
  {
    question: "Which is a non-parametric measure of rank correlation?",
    options: ["Spearman's rank correlation", "Pearson's correlation", "Population variance", "Standard error"],
    answer: 0,
    explanation: "Spearman's rank correlation assesses association using ranked observations."
  },
  {
    question: "In a scatter plot, each point represents:",
    options: ["A paired observation of two variables", "A class interval only", "A population parameter", "A single frequency total"],
    answer: 0,
    explanation: "A scatter plot displays paired values of two numerical variables."
  },
  {
    question: "Which best describes interpolation?",
    options: ["Estimating a value within the range of observed data", "Estimating far beyond all observed data", "Removing observations", "Calculating only the median"],
    answer: 0,
    explanation: "Interpolation estimates values within the range of known observations."
  },
  {
    question: "Extrapolation involves:",
    options: ["Estimating beyond the observed data range", "Estimating only the sample median", "Selecting random samples", "Calculating class frequencies"],
    answer: 0,
    explanation: "Extrapolation predicts values outside the range of observed data and can be less reliable."
  }
];

export default sta202Questions;