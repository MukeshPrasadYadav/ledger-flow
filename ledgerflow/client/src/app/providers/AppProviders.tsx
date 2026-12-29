
import QueryProvider from "./QueryProvider";

interface Props {
  children: React.ReactNode;
}

const AppProviders = ({ children }: Props) => {
  return (
    <QueryProvider>
      {children}
    </QueryProvider>
  );
};

export default AppProviders;