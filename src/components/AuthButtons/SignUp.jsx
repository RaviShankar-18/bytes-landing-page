function SignUp({ text = "Sign Up" }) {
  return (
    <button className="px-6 py-2 rounded-lg bg-cyan-400 text-black hover:bg-cyan-500 transition font-medium">
      {text}
    </button>
  );
}

export default SignUp;
