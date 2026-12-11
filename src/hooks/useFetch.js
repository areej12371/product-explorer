import { useState, useEffect } from "react";

/**
 * useFetch: loads JSON from `url` and tracks loading / error state.
 * Pass null as the url to skip fetching.
 *
 * The result is stored together with the url it belongs to. `loading` is
 * true whenever the stored url differs from the current url, so there is
 * never a render that shows old data for a new url.
 *
 * AbortController cancels an in-flight request when the url changes or the
 * component unmounts, so an old slow response can never overwrite a newer one.
 */
export default function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: null });

  useEffect(() => {
    if (!url) return;
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => setResult({ url, data, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return; // we cancelled it ourselves
        setResult({ url, data: null, error: err.message || "Something went wrong" });
      });

    return () => controller.abort();
  }, [url]);

  const loading = Boolean(url) && result.url !== url;
  return {
    data: loading ? null : result.data,
    error: loading ? null : result.error,
    loading,
  };
}
