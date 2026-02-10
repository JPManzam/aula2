import { CalibrationWizard } from './components/CalibrationWizard';
import { PlanSelection } from './components/PlanSelection';
import { MainDashboard } from './components/Dashboard/MainDashboard';
import { useUserStore } from './store/useUserStore';

function App() {
  const { profile } = useUserStore();

  // 1. Se não calibrou, faz o Quiz
  if (!profile.isCalibrated) {
    return <CalibrationWizard />;
  }

  // 2. Se calibrou mas não escolheu plano, mostra Seleção de Plano
  if (!profile.selectedPlan) {
    return <PlanSelection />;
  }

  // 3. Se calibrou e escolheu plano, mostra o Dashboard Real
  return <MainDashboard />;
}


export default App;
