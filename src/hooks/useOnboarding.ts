import { useLocalStorage } from "./useLocalStorage";

export const useOnboarding = () => {
  const [completed, setCompleted] = useLocalStorage<boolean>("worry_window_onboarding", false);

  const finish = () => setCompleted(true);

  return { completed, finish };
};
