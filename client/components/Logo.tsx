import { clsx } from "cn";

export const Logo = ({ className }: PropsWithClassName) => {
  return (
    <svg
      className={clsx(className)}
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M46.8 14.5V2C38.8 2 31 4.69999 25.4 9.39999L23.9 10.6L22.4 9.39999C16.7 4.69999 9 2 1 2V14.5C1 17.9 2.20001 21.1 4.20001 23.8C2.20001 26.5 1 29.7 1 33.1V45.6C9 45.6 16.8 42.9 22.4 38.2L23.9 37C20 34.7 17.6 30.6 17.6 26V21.6C17.6 17.1 20 12.9 23.9 10.6C27.8 12.9 30.2 17.1 30.2 21.6V26C30.2 30.5 27.8 34.7 23.9 37L25.4 38.2C31.1 42.9 38.8 45.6 46.8 45.6V33.1C46.8 29.7 45.6 26.5 43.6 23.8C45.6 21.1 46.8 17.9 46.8 14.5Z" />
    </svg>
  );
};
