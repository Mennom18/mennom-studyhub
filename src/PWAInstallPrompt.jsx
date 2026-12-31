
import React, { useEffect, useState } from "react";

export default function PWAInstallPrompt() {
  const [installEvent, setInstallEvent] = useState(null);
  const [showInstructions, setShowInstructions] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const ios =
      /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

    setIsIOS(ios);

    const checkInstalled = () => {
      setIsInstalled(
        window.matchMedia("(display-mode: standalone)").matches ||
        navigator.standalone === true
      );
    };

    checkInstalled();

    const handleInstallAvailable = (event) => {
      event.preventDefault();
      setInstallEvent(event);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setInstallEvent(null);
      setShowInstructions(false);
    };

    window.addEventListener("beforeinstallprompt", handleInstallAvailable);
    window.addEventListener("appinstalled", handleInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallAvailable);
      window.removeEventListener("appinstalled", handleInstalled);
    };
  }, []);

  const installApp = async () => {
    if (isIOS) {
      setShowInstructions(true);
      return;
    }

    if (installEvent) {
      installEvent.prompt();
      await installEvent.userChoice;
      setInstallEvent(null);
      return;
    }

    setShowInstructions(true);
  };

  if (isInstalled) return null;

  return (
    <>
      <div style={{
        background: "#123b78",
        color: "#fff",
        padding: "14px 16px",
        borderRadius: "12px",
        margin: "12px 0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "12px",
        flexWrap: "wrap"
      }}>
        <div>
          <strong>Get MENNOM STUDYHUB on your phone</strong>
          <div style={{ fontSize: "13px", marginTop: "4px" }}>
            Install the app for easier access anytime.
          </div>
        </div>

        <button onClick={installApp} style={{
          background: "#fff",
          color: "#123b78",
          border: "none",
          borderRadius: "8px",
          padding: "11px 17px",
          fontWeight: "700",
          cursor: "pointer"
        }}>
          Install App
        </button>
      </div>

      {showInstructions && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          zIndex: 99999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px"
        }}>
          <div style={{
            background: "#fff",
            color: "#172033",
            borderRadius: "16px",
            padding: "24px",
            width: "100%",
            maxWidth: "380px"
          }}>
            <h2 style={{ color: "#123b78", marginTop: 0 }}>
              Install MENNOM STUDYHUB
            </h2>

            {isIOS ? (
              <>
                <p>To install on your iPhone:</p>
                <ol style={{ lineHeight: 1.8, paddingLeft: "22px" }}>
                  <li>Open this website in Safari.</li>
                  <li>Tap the Share button.</li>
                  <li>Select "Add to Home Screen".</li>
                  <li>Tap "Add" to finish.</li>
                </ol>
                <p style={{ fontSize: "13px", color: "#555" }}>
                  If using another browser, open the link in Safari first.
                </p>
              </>
            ) : (
              <>
                <p>To install on Android:</p>
                <ol style={{ lineHeight: 1.8, paddingLeft: "22px" }}>
                  <li>Open this website in Chrome.</li>
                  <li>Open the browser menu.</li>
                  <li>Select "Install app" or "Add to Home screen".</li>
                  <li>Follow the installation instructions.</li>
                </ol>
              </>
            )}

            <button onClick={() => setShowInstructions(false)} style={{
              background: "#123b78",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "12px 20px",
              width: "100%",
              fontWeight: "700",
              cursor: "pointer"
            }}>
              Got it
            </button>
          </div>
        </div>
      )}
    </>
  );
}
