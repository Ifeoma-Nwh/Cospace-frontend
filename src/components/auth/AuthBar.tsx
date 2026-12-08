import IUser from "../../interfaces/user";
import Avatar from "../account/Avatar";
import Modal from "../modal/Modal";
import LoginForm from "./LoginForm";
import Logout from "./Logout";
import RegisterForm from "./RegisterForm";

type Props = {
  authUser: IUser | null | undefined;
};

export default function AuthBar({ authUser }: Props) {
  console.log("🚀 ~ AuthBar ~ authUser:", authUser);

  if (!authUser) {
    return (
      <div className="flex w-1/3">
        <Modal
          label="Sign up"
          btnClass="btn w-full border-x border-clr-dark"
          modalBgColor="bg-clr-light"
        >
          <RegisterForm />
        </Modal>
        <Modal
          label="Log in"
          btnClass="btn-secondary w-full"
          modalBgColor="bg-clr-light"
        >
          <LoginForm />
        </Modal>
      </div>
    );
  }
  return (
    <div className="flex gap-x-4 justify-between items-center pr-4">
      <Avatar authUser={authUser} />
      <Logout />
    </div>
  );
}
