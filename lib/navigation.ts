type BrowserHistory = {
  navigation?: { canGoBack: boolean };
  history: Pick<History, "length">;
};

export function hasPreviousPage({ navigation, history }: BrowserHistory) {
  return navigation?.canGoBack ?? history.length > 1;
}
