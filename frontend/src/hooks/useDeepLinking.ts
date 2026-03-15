import { useEffect } from 'react';
import { useStore } from '../store/AgriStore';

export function useDeepLinking() {
    const setActiveView = useStore(state => state.setActiveView);
    // Ideally we would also have a store setter for the current active analysis to view.
    // Assuming we have a unified state for 'currentAnalysis' in the future, we'd set it here.

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const shareParam = params.get('share');

        if (shareParam) {
            try {
                // Decode unicode-safe Base64
                const decodedStr = decodeURIComponent(escape(atob(shareParam)));
                const payload = JSON.parse(decodedStr);
                
                console.log('Restored payload from deep link:', payload);
                // Here we would dispatch the payload to the store to view the results
                
                // Switch to Results view
                setActiveView('Results');

                // Clean up URL without refreshing
                const newUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
                window.history.pushState({ path: newUrl }, '', newUrl);

            } catch (error) {
                console.error("Failed to decode share URL", error);
            }
        }
    }, [setActiveView]);
}
