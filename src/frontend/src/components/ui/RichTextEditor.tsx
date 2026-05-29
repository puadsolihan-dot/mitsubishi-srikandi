import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: number;
}

const TOOLBAR_MODULES = {
  toolbar: [
    [{ header: [1, 2, 3, 4, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ indent: "-1" }, { indent: "+1" }],
    [{ align: [] }],
    ["link", "image", "blockquote", "code-block"],
    [{ color: [] }, { background: [] }],
    ["clean"],
  ],
};

const FORMATS = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "bullet",
  "indent",
  "align",
  "link",
  "image",
  "blockquote",
  "code-block",
  "color",
  "background",
];

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Tulis konten di sini...",
  minHeight = 300,
}: RichTextEditorProps) {
  return (
    <div
      className="rich-text-editor"
      style={{ minHeight }}
      data-ocid="rich_text_editor.editor"
    >
      <ReactQuill
        theme="snow"
        value={value}
        onChange={onChange}
        modules={TOOLBAR_MODULES}
        formats={FORMATS}
        placeholder={placeholder}
        style={{ minHeight }}
      />
    </div>
  );
}
