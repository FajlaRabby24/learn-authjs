import Image from "next/image";
import { auth } from "../../auth";

const UserPage = async () => {
  const session = await auth();
  if (!session?.user) return;
  return (
    <div>
      <h1>Next auth </h1>
      <p>user signed in wth name: {session?.user.name}</p>
      <p>user signed in with email: {session.user.email}</p>
      {session.user.image && (
        <Image
          src={session.user.image}
          alt="user image"
          width={48}
          height={48}
          className="rounded-full"
        />
      )}
    </div>
  );
};

export default UserPage;
