import React, { useState, useRef, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { AttachIcon } from "@/src/components/ui/Icons";
import { Spinner } from "@/src/components/ui/Spinner";

interface FileUploadButtonProps {
  onFilesSelected: (files: File[]) => Promise<void>;
  disabled?: boolean;
}

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_TYPES =
  "image/png,image/jpeg,image/gif,image/webp,application/pdf,text/plain,text/csv";

export const FileUploadButton: React.FC<FileUploadButtonProps> = ({
  onFilesSelected,
  disabled = false,
}) => {
  const { t } = useTranslation();
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      // Copied first because clearing the input below also empties the live FileList.
      const files = Array.from(e.target.files ?? []);
      if (files.length === 0) return;

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setError(null);

      const validFiles: File[] = [];
      for (const file of files) {
        if (file.size > MAX_FILE_SIZE) {
          setError(t("batch.fileTooLarge", { name: file.name }));
          continue;
        }

        validFiles.push(file);
      }

      if (validFiles.length === 0) return;

      setIsUploading(true);
      try {
        await onFilesSelected(validFiles);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Upload failed";
        setError(msg);
      } finally {
        setIsUploading(false);
      }
    },
    [onFilesSelected, t],
  );

  const handleClick = useCallback(() => {
    setError(null);
    fileInputRef.current?.click();
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled || isUploading}
        className="p-2 rounded-lg text-text-secondary hover:bg-surface-secondary hover:text-primary cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        title={t("batch.attachFile")}
        aria-label={t("batch.attachFile")}
      >
        {isUploading ? <Spinner className="w-5 h-5" /> : <AttachIcon className="w-5 h-5" />}
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_TYPES}
        multiple
        onChange={handleFileChange}
        className="hidden"
        tabIndex={-1}
      />

      {error && (
        <span role="alert" className="text-xs text-error truncate animate-in fade-in">
          {error}
        </span>
      )}
    </>
  );
};
