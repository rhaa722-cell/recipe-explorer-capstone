import { useOutletContext } from "react-router-dom";
import RecipeForm from "../components/RecipeForm";

export default function Submit() {
  const { showToast } = useOutletContext();
  return <RecipeForm onToast={showToast} />;
}