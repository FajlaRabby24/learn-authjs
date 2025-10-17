import Link from "next/link";
import { auth } from "../auth";
import SigninButton from "../components/common/button/SigninButton";
import SignOutButton from "../components/common/button/SignOutButton";

const Home = async () => {
  const session = await auth();
  console.log(session);

  if (session?.user) {
    return (
      <>
        <Link href={"/user-info"}>User Info</Link>
        <SignOutButton />
      </>
    );
  }

  return (
    <div>
      <p>You are not Signed in</p>
      <SigninButton />
    </div>
  );
};

export default Home;
