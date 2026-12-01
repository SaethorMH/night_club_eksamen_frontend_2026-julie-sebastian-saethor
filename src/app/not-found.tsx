import Link from "next/link";
import SecondaryButton from "./components/buttons/SecondaryButton";

type Props = {
  href: string;
};

export default function NotFound({ href }: Props) {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-6 text-center px-6">
      <h2 className="text-8xl font-bold">404 Error</h2>
      <h4>Oh noooooooo </h4>
      <p className="max-w-md">
        Looks like you've wandered into the backroom.
        <br></br>
        Click below to get back on the dance floor.
      </p>

      <SecondaryButton  href="/" text="Back to the dance floor" />
    </section>
  );
}
