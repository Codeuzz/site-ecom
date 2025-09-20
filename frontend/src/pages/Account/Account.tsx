import Button from "@components/Button/Button";
import UserIcon from "@icons/user.svg?react";

const AccountPage = () => {
  return (
    <div className="flex flex-row justify-between bg-primary-bg min-w-1/2 justify-self-center p-4 mt-4">
      <div className="flex flex-col gap-2 items-start text-sm">
        <div className="border-2 border-primary text-primary p-2 rounded-full">
          <UserIcon />
        </div>
        <span className="text-white font-medium">Firstname</span>
        <span className="text-text-2">email</span>
      </div>
      <div className="flex flex-col gap-2">
        <Button style="white" action={() => ""}>
          Manage store
        </Button>
        <Button style="purple" action={() => ""}>
          Sign out
        </Button>
      </div>
    </div>
  );
};

export default AccountPage;
