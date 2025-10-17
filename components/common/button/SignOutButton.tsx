"use client";

import { logout } from "../../../lib/actions/auth";
import { Button } from "../../ui/button";

const SignOutButton = () => {
  return <Button onClick={() => logout()}>Sign Out</Button>;
};

export default SignOutButton;
