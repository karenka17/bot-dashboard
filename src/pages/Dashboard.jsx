import Metrics from "../assets/components/Metrics";
import PredictionForm from "../assets/components/PredictionForm";
import FeatureImportance from "../assets/components/FeatureImportance";
import DataTable from "../assets/components/DataTable";

function Dashboard(){
    return(
        <div>
            <h1 className="mb-4">
                Bot Detection Dashboard
            </h1>

            <div className="row g-4">
                <div className="col-md-6">
                    <Metrics/>
                </div>
                <div className="col-md-6">
                    <PredictionForm/>
                </div>

                <div className="col-12">
                    <FeatureImportance/>
                </div>
                <div className="col-12">
                    <DataTable/>
                </div>
            </div>
         </div>
    );
}
export default Dashboard