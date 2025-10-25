import { forwardRef, useState, useMemo } from "react";
import TextInput, { type TextInputProps } from "../TextInput/TextInput";
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";

interface Props extends TextInputProps {
  initialShowPass?: boolean;
}

const TextInputPassword = forwardRef<HTMLInputElement, Props>(
  ({ initialShowPass, ...props }, ref) => {
    const [show, setShow] = useState(initialShowPass);
    const EyeButton = useMemo(() => {
      return (
        <button
          className="absolute bottom-[50%] top-[50%]"
          type="button"
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? (
          <EyeIcon className="h-5 w-5" />
        ) : (
          <EyeSlashIcon className="h-5 w-5" />
        )}
        </button>
      );
    }, [show]);
    return (
      <div className="relative">
        <TextInput
          {...props}
          type={!show ? "password" : "text"}
          ref={ref}
          rightIcon={EyeButton}
        />
      </div>
    );
  },
);

export default TextInputPassword;
