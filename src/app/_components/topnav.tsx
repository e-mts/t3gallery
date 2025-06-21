import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { SimpleUploadButton } from "./simple-upload-button";
import { Button } from "~/components/ui/button";
import { Slider } from "~/components/ui/slider";
import Link from "next/link";

export function TopNav() {
  return (
    <nav className="nav-bg fixed flex w-full items-center justify-between border-b p-4 pt-6 text-xl font-semibold">
      <div>
        <Link href="/">Gallery</Link>
      </div>
      <div className="flex flex-row items-center gap-4">
        <SignedOut>
          <SignInButton />
          <SignUpButton />
        </SignedOut>
        <SignedIn>
          <Slider
            className="w-24 max-w-full sm:w-40 md:w-64"
            defaultValue={[100]}
            max={100}
            step={1}
          />
          <Button asChild variant="ghost">
            <Link href="/">Select</Link>
          </Button>
          <SimpleUploadButton />
          <UserButton />
        </SignedIn>
      </div>
    </nav>
  );
}
