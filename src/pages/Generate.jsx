import { useState, useRef, useEffect } from "react";
import { File } from "lucide-react";
import html2pdf from "html2pdf.js";
import { marked } from "marked";

// ✅ TipTap imports
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

// ✅ Clerk Auth
import { SignedIn, SignedOut, RedirectToSignIn } from "@clerk/clerk-react";

export default function GeneratePage() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [techStack, setTechStack] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);

    const pdfRef = useRef();

    const editor = useEditor({
        extensions: [StarterKit],
        content: content,
        onUpdate: ({ editor }) => {
            setContent(editor.getHTML());
        }
    });

    useEffect(() => {
        if (editor && content) {
            editor.commands.setContent(content);
        }
    }, [content, editor]);

    const handleGenerate = async () => {
        setLoading(true);

        try {
            const res = await fetch("https://au-synopsys-backend-1.onrender.com/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    title,
                    description,
                    techStack
                }),
            });

            const data = await res.json();
            const cleanHTML = marked.parse(data.output);
            setContent(cleanHTML);

        } catch (err) {
            console.error(err);
            alert("Backend error ❌");
        }

        setLoading(false);
    };

    const handleDownload = () => {
        const element = pdfRef.current;

        if (!element) {
            alert("No content found!");
            return;
        }

        const originalBg = document.body.style.background;
        document.body.style.background = "#ffffff";

        const opt = {
            margin: 0.5,
            filename: "synopsis.pdf",
            image: { type: "jpeg", quality: 1 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
        };

        html2pdf()
            .set(opt)
            .from(element)
            .save()
            .then(() => {
                document.body.style.background = originalBg;
            });
    };

    return (
        <>
            <SignedIn>
                <div className="flex justify-center text-center pt-20 bg-[url('/assets/light-hero-gradient.svg')] dark:bg-[url('/assets/dark-hero-gradient.svg')] bg-no-repeat bg-cover">

                    <div className="min-h-screen text-white w-150">

                        <h1 className="text-3xl font-bold mb-6 text-center">
                            Generate Your Synopsis 🚀
                        </h1>

                        <div className="max-w-3xl mx-auto bg-gray-900 p-6 rounded-2xl shadow-lg">

                            <label className="block mb-2 flex ">Project Title</label>
                            <input
                                type="text"
                                className="w-full p-3 rounded bg-gray-800 mb-4"
                                placeholder="Enter project title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                            />

                            <label className="block mb-2 flex">Project Description</label>
                            <textarea
                                className="w-full p-3 rounded bg-gray-800 mb-4"
                                rows="4"
                                placeholder="Describe your project..."
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />

                            <label className="block mb-2 flex">Select Tech Stack</label>
                            <select
                                className="w-full p-3 rounded bg-gray-800 mb-4"
                                value={techStack}
                                onChange={(e) => setTechStack(e.target.value)}
                            >
                                <option value="MERN">MERN</option>
                                <option value="MEAN">MEAN</option>
                                <option value="Django">Django</option>
                                <option value="Firebase">Firebase</option>
                                <option value="Not-decide">Other</option>
                            </select>

                            <div className="mb-6">
                                <label className="flex items-center gap-2 mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
                                    <File className="w-4 h-4" />
                                    Upload Image
                                </label>

                                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-purple-500 hover:bg-purple-50 transition dark:border-gray-600 dark:hover:bg-gray-800">

                                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                        <File className="w-8 h-8 mb-2 text-gray-400" />
                                        <p className="text-sm text-gray-500">
                                            Click to upload or drag & drop
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            PNG, JPG (MAX. 5MB)
                                        </p>
                                    </div>

                                    <input
                                        type="file"
                                        className="hidden"
                                        onChange={(e) => setImage(e.target.files[0])}
                                    />
                                </label>
                            </div>

                            <button
                                onClick={handleGenerate}
                                className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded font-semibold"
                            >
                                {loading ? "Generating...please wait few seconds" : "Generate Synopsis"}
                            </button>

                        </div>

                        {content && (
                            <div className="max-w-3xl mx-auto mt-8 bg-gray-900 p-6 rounded-2xl">
                                <h2 className="text-xl font-bold mb-4">Generated Output 📄</h2>

                                {editor && (
                                    <div className="bg-white text-black p-3 rounded">
                                        <div className="mb-2 flex gap-2">
                                            <button onClick={() => editor.chain().focus().toggleBold().run()}>
                                                Bold
                                            </button>
                                            <button onClick={() => editor.chain().focus().toggleItalic().run()}>
                                                Italic
                                            </button>
                                            <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
                                                H1
                                            </button>
                                        </div>

                                        <EditorContent editor={editor} />
                                    </div>
                                )}

                                <div
                                    ref={pdfRef}
                                    className="bg-white text-black p-6 mt-4 rounded"
                                    dangerouslySetInnerHTML={{ __html: content }}
                                ></div>

                                <button
                                    onClick={handleDownload}
                                    className="mt-4 w-full bg-green-600 hover:bg-green-700 p-3 rounded font-semibold"
                                >
                                    Download PDF 📥
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </SignedIn>

            <SignedOut>
                <RedirectToSignIn />
            </SignedOut>
        </>
    );
}