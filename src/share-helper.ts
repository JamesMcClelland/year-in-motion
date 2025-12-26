import { toPng } from "html-to-image";

type ShareOpts = {
    title?: string;
    text?: string;
    filename?: string;
};

const STORY_WIDTH = 450;
const STORY_HEIGHT = 800;

// Extracted helper: captures the target element and returns a File (PNG)
export async function captureToFile(targetEl: HTMLElement, filename = "year-in-review.png"): Promise<File> {
    if (!targetEl) throw new Error("No target element provided");

    // Wait for fonts/images to be ready if available
    if (document.fonts?.ready) {
        try {
            await document.fonts.ready;
        } catch {
            // swallow font readiness errors - capture can still proceed
        }
    }

    //Temporarily hard set the width and height of the targetEl to STORY_W and STORY_H

    targetEl.style.width = `${STORY_WIDTH}px`;
    targetEl.style.height = `${STORY_HEIGHT}px`;

    const dataUrl = await toPng(targetEl, {
        width: STORY_WIDTH,
        height: STORY_HEIGHT,
        pixelRatio: 1, // CRITICAL — do NOT use DPR here
        backgroundColor: "#000",
        style: {
            width: `${STORY_WIDTH}px`,
            height: `${STORY_HEIGHT}px`
        }
    });

    // wrapper.remove();


    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], filename, { type: "image/png" });

    targetEl.style.width = "";
    targetEl.style.height = "";
    return file;
}

export async function captureAndShare(
    targetEl: HTMLElement,
    { title, text, filename = "year-in-review.png" }: ShareOpts = {}
) {
    if (!targetEl) throw new Error("No target element provided");

    try {
        const file = await captureToFile(targetEl, filename);

        // Share if supported
        const nav = navigator as Navigator & {
            canShare?: (data: { files?: File[] }) => boolean;
        };
        let canShareFiles = false;
        try {
            canShareFiles =
                typeof navigator.share === "function" &&
                typeof nav.canShare === "function" &&
                !!nav.canShare({ files: [file] });
        } catch (e) {
            canShareFiles = false;
        }

        if (canShareFiles) {
            try {
                await navigator.share({
                    title: title ?? "My Year in Sport",
                    text: text ?? "Here’s my year in review.",
                    files: [file]
                });
                return { ok: true as const, mode: "share" as const };
            } catch {
                // fall back to download
            }
        }

        // Fallback: download the image
        const blobUrl = URL.createObjectURL(new Blob([file], { type: file.type }));
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = filename;
        document.body.appendChild(a);
        try {
            a.click();
        } catch (e) {
            try {
                window.location.assign(blobUrl);
            } catch (e2) {
                // ignore
            }
        }
        a.remove();
        URL.revokeObjectURL(blobUrl);

        return { ok: true as const, mode: "download" as const };
    } catch (err) {
        throw err;
    }
}

export async function captureAndDownload(ref: HTMLElement, filename = "capture.png") {
    const file = await captureToFile(ref, filename);

    const blobUrl = URL.createObjectURL(new Blob([file], { type: file.type }));
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    try {
        a.click();
    } catch (e) {
        try {
            window.location.assign(blobUrl);
        } catch (e2) {
            // ignore
        }
    }
    a.remove();
    URL.revokeObjectURL(blobUrl);

    return { ok: true as const, mode: "download" as const };
}