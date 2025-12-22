import LayoutSite from "./components/layout/LayoutSite";
import { AntdProviders } from "./providers/AntdProviders";
const App = () => {
  return (
    <AntdProviders>
      <LayoutSite />
    </AntdProviders>
  );
};
export default App;
