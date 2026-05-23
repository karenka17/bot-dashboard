import { useState } from "react";
import { predictBot } from "../../utils/fakeModel";
import { fakeUsers } from "../../data/fakeData";

function PredictionForm() {

    const [followers, setFollower] = useState("");
    const [result, setResult] = useState("");

    const handlePredict = () => {

        const prediction = predictBot(Number(followers));

        setResult(prediction);

        fakeUsers.push({
            id: fakeUsers.length + 1,
            followers: Number(followers),
            following: 100,
            label: prediction
        });

        window.location.reload();
    };

    return (
        <div className="card shadow-sm">
            <div className="card-body">

                <h2 className="mb-4">Predicción</h2>

                <input
                    type="number"
                    className="form-control mb-3"
                    placeholder="Followers"
                    value={followers}
                    onChange={(e) => setFollower(e.target.value)}
                />

                <button
                    className="btn btn-primary"
                    onClick={handlePredict}
                >
                    Predecir
                </button>

                {result && (
                    <div className="alert alert-info mt-4">
                        Resultado: <strong>{result}</strong>
                    </div>
                )}

            </div>
        </div>
    );
}

export default PredictionForm;