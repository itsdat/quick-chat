import assets from "@/assets/assets";
import { useAuth } from "@/hooks/useAuth";
import { useState, useRef, useLayoutEffect } from "react";

export default function LoginPage() {
  const [currState, setCurrState] = useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [bio, setBio] = useState<string>("");
  const [isDataSubmmited, setIsDataSubmmited] = useState<boolean>(false);

  const isSignUp = currState === "signup";

  const containerRef = useRef<HTMLDivElement>(null);
  const signInRef = useRef<HTMLSpanElement>(null);
  const signUpRef = useRef<HTMLSpanElement>(null);
  const arrowRef = useRef<HTMLImageElement>(null);

  const [containerW, setContainerW] = useState(0);
  const [signInW, setSignInW] = useState(0);
  const [signUpW, setSignUpW] = useState(0);
  const [arrowW, setArrowW] = useState(20);

  useLayoutEffect(() => {
    if (containerRef.current) setContainerW(containerRef.current.offsetWidth);
    if (signInRef.current) setSignInW(signInRef.current.offsetWidth);
    if (signUpRef.current) setSignUpW(signUpRef.current.offsetWidth);
    if (arrowRef.current) setArrowW(arrowRef.current.offsetWidth);
  }, []);

  const toggleState = () => {
    setCurrState(isSignUp ? "signin" : "signup");
  };

  const signInX = isSignUp ? containerW - signInW : 0;
  const signUpX = isSignUp ? containerW - signUpW : 0;
  const arrowX = isSignUp ? 0 : containerW - arrowW;

  const { login } = useAuth();

  const onSubmitHandler = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (currState === "signup" && !isDataSubmmited) {
      setIsDataSubmmited(true);
      return;
    }

    login(currState, { fullName, email, password, bio });
  };

  return (
    <div className="min-h-screen bg-cover bg-center flex items-center justify-center sm:justify-center gap-[10%] max-sm:flex-col backdrop-blur-2xl">
      <div className="relative inline-block select-none">
        <img src={assets.logo_big} alt="" className="w-[min(30vw,250px)]" />
        <img
          src={assets.logo_big}
          alt=""
          style={{ clipPath: "inset(70% 0 0 0)" }}
          className="w-[min(30vw,250px)] absolute top-0 left-0 brightness-0 dark:brightness-100"
        />
      </div>

      <form
        onSubmit={onSubmitHandler}
        className="border-2 dark:bg-white/8 bg-white/30 text-white dark:border-gray-600 border-zinc-100 p-6 min-w-sm flex flex-col gap-6 rounded-2xl shadow-xl"
      >
        <div ref={containerRef} className="relative h-8 w-full">
          {/* Sign In - luôn mounted, chỉ đổi opacity + vị trí */}
          <span
            ref={signInRef}
            style={{
              transform: `translateX(${signInX}px)`,
              opacity: isSignUp ? 0 : 1,
            }}
            className="absolute text-violet-700 dark:text-white top-0 left-0 font-medium text-2xl whitespace-nowrap transition-all duration-300 ease-in-out"
          >
            Sign In
          </span>

          {/* Sign Up - luôn mounted, chỉ đổi opacity + vị trí */}
          <span
            ref={signUpRef}
            style={{
              transform: `translateX(${signUpX}px)`,
              opacity: isSignUp ? 1 : 0,
            }}
            className="absolute text-violet-700 dark:text-white top-0 left-0 font-medium text-2xl whitespace-nowrap transition-all duration-300 ease-in-out"
          >
            Sign Up
          </span>

          {isDataSubmmited && (
            <img
              src={assets.arrow_icon}
              ref={arrowRef}
              onClick={() => setIsDataSubmmited(false)}
              style={{
                transform: `translateX(${arrowX}px) rotate(${isSignUp ? 0 : 180}deg)`,
              }}
              className="absolute top-1/2 -translate-y-1/2 cursor-pointer w-5 transition-transform duration-300 ease-in-out"
              alt=""
            />
          )}
        </div>

        {currState === "signup" && !isDataSubmmited && (
          <input
            onChange={(e) => setFullName(e.target.value)}
            value={fullName}
            type="text"
            className="p-2 dark:border border-gray-500 dark:bg-transparent text-black dark:text-white bg-white shadow-inner shadow-[#dedcdc] dark:shadow-violet-800 rounded-full focus:outline-none focus:ring-[1.5px] focus:ring-indigo-500"
            placeholder="Full Name"
            required
          />
        )}

        {!isDataSubmmited && (
          <>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email"
              className="p-2 dark:border border-gray-500 dark:bg-transparent text-black dark:text-white bg-white shadow-inner shadow-[#dedcdc] dark:shadow-violet-800 rounded-full focus:outline-none focus:ring-[1.5px] focus:ring-indigo-500"
              placeholder="Email Address"
              required
            />
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              className="p-2 dark:border border-gray-500 dark:bg-transparent text-black dark:text-white bg-white shadow-inner shadow-[#dedcdc] dark:shadow-violet-800 rounded-full focus:outline-none focus:ring-[1.5px] focus:ring-indigo-500"
              placeholder="Password"
              required
            />
          </>
        )}
        {currState === "signup" && isDataSubmmited && (
          <textarea
            rows={4}
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            className="p-2 dark:border border-gray-500 dark:bg-transparent text-black dark:text-white bg-white shadow-inner shadow-[#dedcdc] dark:shadow-violet-800 rounded-2xl focus:outline-none focus:ring-[1.5px] focus:ring-indigo-500"
            placeholder="Bio"
            required
          />
        )}
        <button
          type="submit"
          className="py-2 bg-linear-to-r from-purple-400 to-violet-600 text-white rounded-full cursor-pointer"
        >
          {currState === "signup" ? "Create Account" : "Login Now"}
        </button>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <input type="checkbox" />
          <p>Agree to the terms of use & pravicy policy.</p>
        </div>

        <div className="flex flex-col gap-2">
          {currState === "signin" ? (
            <p className="text-sm text-gray-600">
              Create an account{" "}
              <span
                onClick={toggleState}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Click here
              </span>
            </p>
          ) : (
            <p className="text-sm text-gray-600">
              Already have an account?{" "}
              <span
                onClick={toggleState}
                className="font-medium text-violet-500 cursor-pointer"
              >
                Login here
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
