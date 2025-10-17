"use client";

import { login } from "../../../lib/actions/auth";
import { Button } from "../../ui/button";

const SigninButton = () => {
  return <Button onClick={() => login()}>Sign in with Github</Button>;
};

export default SigninButton;
