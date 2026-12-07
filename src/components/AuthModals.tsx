"use client";

import { useState } from "react";
import { X, Lock, Mail, User, Phone, CheckCircle2 } from "lucide-react";

export type AuthModalType = "login" | "forgot" | "register" | null;

interface AuthModalsProps {
  activeModal: AuthModalType;
  onClose: () => void;
  onSwitch: (modal: AuthModalType) => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const PHONE_REGEX = /^\d{10}$/;

export default function AuthModals({
  activeModal,
  onClose,
  onSwitch,
}: AuthModalsProps) {
  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginStatus, setLoginStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  // Forgot password state
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotStatus, setForgotStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  // Registration state
  const [regType, setRegType] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [regTerms, setRegTerms] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [regStatus, setRegStatus] = useState<{
    type: "error" | "success";
    message: string;
  } | null>(null);

  if (!activeModal) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(loginEmail.trim())) {
      setLoginStatus({
        type: "error",
        message: "** Please Enter Valid Email **",
      });
      return;
    }
    if (!loginPassword.trim()) {
      setLoginStatus({
        type: "error",
        message: "** Please Enter Password **",
      });
      return;
    }
    setLoginStatus({
      type: "success",
      message: "** Login Successful! Redirecting to artist portal... **",
    });
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_REGEX.test(forgotEmail.trim())) {
      setForgotStatus({
        type: "error",
        message: "** Please Enter Valid Email **",
      });
      return;
    }
    setForgotStatus({
      type: "success",
      message: "** Password Recovery Mail Sent Successfully **",
    });
    setForgotEmail("");
  };

  const handleSendOtp = () => {
    if (!regType) {
      setRegStatus({ type: "error", message: "** Please Select Type **" });
      return;
    }
    if (!regName.trim()) {
      setRegStatus({ type: "error", message: "** Please Enter your Name **" });
      return;
    }
    if (!EMAIL_REGEX.test(regEmail.trim())) {
      setRegStatus({
        type: "error",
        message: "** Please Enter Valid Email **",
      });
      return;
    }
    if (!PHONE_REGEX.test(regPhone.trim())) {
      setRegStatus({
        type: "error",
        message: "** Please Enter your Valid 10-Digit Contact Number **",
      });
      return;
    }
    if (!regPassword) {
      setRegStatus({ type: "error", message: "** Please Enter Password **" });
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegStatus({
        type: "error",
        message: "** Password & Confirm Password Should Be Same **",
      });
      return;
    }
    if (!regTerms) {
      setRegStatus({
        type: "error",
        message: "** Please Agree with Terms and Conditions **",
      });
      return;
    }

    const demoOtp = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(demoOtp);
    setEnteredOtp(demoOtp);
    setOtpSent(true);
    setRegStatus({
      type: "success",
      message: `OTP sent! (Demo OTP: ${demoOtp})`,
    });
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      handleSendOtp();
      return;
    }
    if (enteredOtp.trim() !== generatedOtp) {
      setRegStatus({ type: "error", message: "Invalid OTP" });
      return;
    }
    setRegStatus({
      type: "success",
      message: "** Registered Successfully **",
    });
    setOtpSent(false);
    setRegType("");
    setRegName("");
    setRegEmail("");
    setRegPhone("");
    setRegPassword("");
    setRegConfirmPassword("");
    setRegTerms(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1328]/75 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-md bg-[#141e3c] text-[#f9f5ec] shadow-2xl border border-[#d94e34]/25 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#d94e34]/20 px-6 py-4">
          <h3 className="font-serif-display text-xl text-[#f9f5ec]">
            {activeModal === "login" && "Login"}
            {activeModal === "forgot" && "Forgot Password"}
            {activeModal === "register" && "Registration"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-[#f9f5ec]/70 hover:text-[#d94e34] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {activeModal === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginStatus && (
                <p
                  className={`text-sm font-medium ${
                    loginStatus.type === "error"
                      ? "text-red-400"
                      : "text-emerald-400"
                  }`}
                >
                  {loginStatus.message}
                </p>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Email Id"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2.5 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-3.5 h-4 w-4 text-white/40" />
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2.5 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#d94e34] py-2.5 text-sm font-bold uppercase tracking-wider text-white border border-transparent hover:bg-[#1c294f] hover:border-[#d94e34] hover:text-[#f9f5ec] transition-colors cursor-pointer"
              >
                Login
              </button>

              <div className="flex items-center justify-between pt-2 text-xs text-white/75">
                <button
                  type="button"
                  onClick={() => {
                    setLoginStatus(null);
                    onSwitch("forgot");
                  }}
                  className="hover:text-[#d94e34] transition-colors cursor-pointer"
                >
                  Forgot Password?
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLoginStatus(null);
                    onSwitch("register");
                  }}
                  className="hover:text-[#d94e34] transition-colors cursor-pointer"
                >
                  Create an Account
                </button>
              </div>
            </form>
          )}

          {activeModal === "forgot" && (
            <form onSubmit={handleForgotSubmit} className="space-y-4">
              {forgotStatus && (
                <p
                  className={`text-sm font-medium ${
                    forgotStatus.type === "error"
                      ? "text-red-400"
                      : "text-amber-300"
                  }`}
                >
                  {forgotStatus.message}
                </p>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="Email Id"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2.5 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#d94e34] py-2.5 text-sm font-bold uppercase tracking-wider text-white border border-transparent hover:bg-[#1c294f] hover:border-[#d94e34] hover:text-[#f9f5ec] transition-colors cursor-pointer"
              >
                Submit
              </button>

              <div className="text-right pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setForgotStatus(null);
                    onSwitch("login");
                  }}
                  className="text-xs text-[#f9f5ec]/75 hover:text-[#d94e34] transition-colors cursor-pointer"
                >
                  Already Registered? Login
                </button>
              </div>
            </form>
          )}

          {activeModal === "register" && (
            <form onSubmit={handleVerifyOtp} className="space-y-3.5">
              {regStatus && (
                <p
                  className={`text-sm font-medium ${
                    regStatus.type === "error"
                      ? "text-red-400"
                      : "text-emerald-400"
                  }`}
                >
                  {regStatus.message}
                </p>
              )}

              <select
                value={regType}
                onChange={(e) => setRegType(e.target.value)}
                className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-3 py-2.5 text-sm text-[#f9f5ec] focus:border-[#d94e34] focus:outline-none"
              >
                <option value="">Select Type</option>
                <option value="Artist">Artist</option>
                <option value="Buyer">Buyer</option>
              </select>

              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Name"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="Email Id"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <div className="relative">
                <Phone className="absolute left-3 top-3 h-4 w-4 text-white/40" />
                <input
                  type="text"
                  maxLength={10}
                  value={regPhone}
                  onChange={(e) => setRegPhone(e.target.value)}
                  placeholder="Contact"
                  className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-10 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
                />
              </div>

              <input
                type="password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                placeholder="Password"
                className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-3.5 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
              />

              <input
                type="password"
                value={regConfirmPassword}
                onChange={(e) => setRegConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full bg-[#1c294f] border border-[#f9f5ec]/15 px-3.5 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:border-[#d94e34] focus:outline-none"
              />

              {otpSent && (
                <div className="relative">
                  <CheckCircle2 className="absolute left-3 top-3 h-4 w-4 text-[#d94e34]" />
                  <input
                    type="text"
                    value={enteredOtp}
                    onChange={(e) => setEnteredOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="w-full bg-[#1c294f] border border-[#d94e34]/60 px-10 py-2 text-sm text-[#f9f5ec] placeholder:text-[#f9f5ec]/45 focus:outline-none"
                  />
                </div>
              )}

              <label className="flex items-center gap-2 text-xs text-[#f9f5ec]/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={regTerms}
                  onChange={(e) => setRegTerms(e.target.checked)}
                  className="accent-[#d94e34]"
                />
                <span>
                  I Agree with{" "}
                  <a href="#terms" className="text-[#d94e34] underline">
                    Terms and Conditions
                  </a>
                </span>
              </label>

              <button
                type="submit"
                className="w-full bg-[#d94e34] py-2.5 text-sm font-bold uppercase tracking-wider text-white border border-transparent hover:bg-[#1c294f] hover:border-[#d94e34] hover:text-[#f9f5ec] transition-colors cursor-pointer"
              >
                {otpSent ? "Verify & Register" : "Verify"}
              </button>

              <div className="text-right pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setRegStatus(null);
                    onSwitch("login");
                  }}
                  className="text-xs text-[#f9f5ec]/75 hover:text-[#d94e34] transition-colors cursor-pointer"
                >
                  Already Registered?
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
