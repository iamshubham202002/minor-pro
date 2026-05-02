import { useState, useCallback } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export function usePredict() {
  const [loading,  setLoading]  = useState(false);
  const [result,   setResult]   = useState(null);
  const [progress, setProgress] = useState([]);
  const [error,    setError]    = useState(null);

  const STEPS = [
    "Reorienting MRI image...",
    "Running B-spline registration...",
    "Extracting brain tissue (BSE)...",
    "Applying N3 shading correction...",
    "Segmenting grey matter (FCM)...",
    "Running EfficientNet-B0 & MobileNetV2...",
    "Running InceptionV3 & NASNetLarge...",
    "Running DenseNet121, ResNet50 & AlexNet...",
    "Computing weighted ensemble vote...",
  ];

  const predict = useCallback(async (file) => {
    setLoading(true);
    setResult(null);
    setError(null);
    setProgress([]);

    // Simulate processing steps while API call runs
    let stepIdx = 0;
    const stepInterval = setInterval(() => {
      if (stepIdx < STEPS.length) {
        setProgress(prev => [...prev, STEPS[stepIdx++]]);
      } else {
        clearInterval(stepInterval);
      }
    }, 700);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await axios.post("/api/predict", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 120000,
      });

      clearInterval(stepInterval);
      setProgress(STEPS); // mark all done

      if (!data.success) throw new Error(data.error);
      setResult(data);
      toast.success("Analysis complete!");
    } catch (err) {
      clearInterval(stepInterval);
      const msg = err.response?.data?.error || err.message || "Prediction failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
    setProgress([]);
    setLoading(false);
  }, []);

  return { predict, loading, result, progress, error, reset };
}
