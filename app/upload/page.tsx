'use client';

import { useState } from 'react';
import * as XLSX from 'xlsx';
import {
  Upload,
  FileSpreadsheet,
  CheckCircle2,
} from 'lucide-react';

import { useRouter } from 'next/navigation';

export default function UploadPage() {

  const router = useRouter();
  const [file, setFile] =
    useState<File | null>(null);

  const [lembar, setLembar] =
    useState<number[]>([]);

  const [loading, setLoading] =
    useState(false);

    const [
  preview,
  setPreview,
] = useState<any>(null);

const processUpload =
  async () => {
    if (loading) return;

    if (!file) return;

    try {

      setLoading(true);

      const data =
        await file.arrayBuffer();

      const workbook =
        XLSX.read(data);

      const sheetName =
        workbook.SheetNames[0];

      const worksheet =
        workbook.Sheets[sheetName];

      const jsonData =
        XLSX.utils.sheet_to_json(
          worksheet
        );

      const user =
        JSON.parse(
          localStorage.getItem(
            'user'
          ) || '{}'
        );

      const response =
        await fetch(

          process.env
            .NEXT_PUBLIC_API_URL!,

          {

            method: 'POST',

            headers: {
              'Content-Type':
                'text/plain;charset=utf-8',
            },

            body: JSON.stringify({

              action:
                'process-eis-upload',

              username:
                user.username,

              unitup:
                user.unitup,

              lembar,

              rows:
                jsonData,
            }),
          }
        );

      const result =
        await response.json();

      console.log(result);

      if (result.success) {

          alert(
            `Upload completed

        Updated: ${result.updated}
        LUNAS: ${result.lunas}`
          );

          router.push('/dashboard');
        } else {

        alert(
          result.message
        );
      }

    } catch (error) {

      console.error(error);

      alert(
        'Upload failed'
      );

    } finally {

      setLoading(false);
    }
  };

  const toggleLembar = (
  value: number
) => {

  setPreview(null);

  setLembar(prev => {

      if (
        prev.includes(value)
      ) {

        return prev.filter(
          item => item !== value
        );
      }

      return [...prev, value];
    });
  };

  const handleUpload = async () => {

    if (!file) {

      alert('Select file first');

      return;
    }

    if (lembar.length === 0) {

      alert('Select target lembar');

      return;
    }

    try {

      setLoading(true);

      const data =
        await file.arrayBuffer();

      const workbook =
        XLSX.read(data);

      const sheetName =
        workbook.SheetNames[0];

      const worksheet =
        workbook.Sheets[sheetName];

      const jsonData =
        XLSX.utils.sheet_to_json(
          worksheet
        );

      const user = JSON.parse(
        localStorage.getItem('user') || '{}'
      );

      const response = await fetch(
        process.env
          .NEXT_PUBLIC_API_URL!,
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'text/plain;charset=utf-8',
          },

          body: JSON.stringify({
            action:
              'preview-eis-upload',

            unitup:
              user.unitup,

            lembar,

            rows:
              jsonData,
          }),
        }
      );

      const result =
        await response.json();

      console.log(result);

      setPreview(
        result.preview
        );
      

    } catch (error) {

      console.error(error);

      alert('Upload failed');

    } finally {

      setLoading(false);
    }
  };

  

  return (

    <main className="min-h-screen bg-gray-100 p-6">

      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm border border-gray-200">

        {/* HEADER */}

        <div className="mb-8 flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-black text-white">
            <Upload className="h-7 w-7" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Upload EIS
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Upload partial EIS updates safely with lembar validation.
            </p>
          </div>
        </div>

        {/* FILE SECTION */}

        <div className="mb-8 rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6">

          <div className="mb-4 flex items-center gap-3">
            <FileSpreadsheet className="h-5 w-5 text-gray-600" />

            <h2 className="font-semibold text-gray-800">
              Upload Excel File
            </h2>
          </div>

          <label className="flex cursor-pointer items-center justify-center rounded-2xl border bg-white px-6 py-8 transition hover:border-black hover:bg-gray-50">

            <input
              type="file"
              accept=".xlsx,.xls"
              className="hidden"
                onChange={(e) => {

                setPreview(null);

                setFile(
                    e.target.files?.[0] || null
                );
                }}
            />

            <div className="text-center">

              <Upload className="mx-auto mb-3 h-8 w-8 text-gray-500" />

              <p className="font-medium text-gray-700">
                Click to upload EIS file
              </p>

              <p className="mt-1 text-sm text-gray-400">
                XLSX or XLS format
              </p>
            </div>
          </label>

          {file && (

            <div className="mt-4 flex items-center gap-3 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">

              <CheckCircle2 className="h-5 w-5" />

              <span>
                {file.name}
              </span>
            </div>
          )}
        </div>

        {/* LEMBAR */}

        <div className="mb-8 rounded-2xl border bg-gray-50 p-6">

          <h2 className="mb-5 font-semibold text-gray-800">
            Target Lembar
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

            {[1, 2, 3].map(item => {

              const active =
                lembar.includes(item);

              return (

                <button
                  key={item}
                  type="button"
                  onClick={() =>
                    toggleLembar(item)
                  }
                  className={`rounded-2xl border p-5 text-left transition ${
                    active
                      ? 'border-black bg-black text-white'
                      : 'bg-white hover:border-black'
                  }`}
                >

                  <div className="flex items-center justify-between">

                    <div>
                      <p className="text-lg font-bold">
                        Lembar {item}
                      </p>

                      <p className={`mt-1 text-sm ${
                        active
                          ? 'text-gray-300'
                          : 'text-gray-500'
                      }`}>
                        Include this billing segment
                      </p>
                    </div>

                    <div className={`h-5 w-5 rounded-full border-2 ${
                      active
                        ? 'border-white bg-white'
                        : 'border-gray-300'
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* WARNING */}

        <div className="mb-8 rounded-2xl border border-yellow-200 bg-yellow-50 p-5">

          <p className="font-semibold text-yellow-800">
            Operational Warning
          </p>

          <p className="mt-2 text-sm leading-6 text-yellow-700">
            Customers not found inside selected lembar upload will be marked as LUNAS automatically.
            Make sure selected lembar matches the uploaded EIS file.
          </p>

          {preview &&
        preview.will_mark_lunas > 1000 && (

  <div className="mt-5 rounded-2xl border border-red-300 bg-red-50 p-5">

    <p className="font-bold text-red-700">

      High Impact Warning

    </p>

    <p className="mt-2 text-sm leading-6 text-red-600">

      This upload will mark
      {' '}
      {preview.will_mark_lunas}
      {' '}
      customers as LUNAS.

      Please verify target lembar carefully before continuing.

    </p>

  </div>
)}
        </div>

        {preview && (

  <div className="mb-8 rounded-2xl border border-blue-200 bg-blue-50 p-6">

    <h2 className="mb-5 text-xl font-bold text-blue-900">

      Upload Preview

    </h2>

    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

      <div className="rounded-xl bg-white p-4">

        <p className="text-sm text-gray-500">
          Upload Rows
        </p>

        <p className="mt-2 text-2xl font-bold">

          {
            preview.total_upload_rows
          }

        </p>
      </div>

      <div className="rounded-xl bg-white p-4">

        <p className="text-sm text-gray-500">
          Matched Customers
        </p>

        <p className="mt-2 text-2xl font-bold">

          {
            preview.matched_customers
          }

        </p>
      </div>

      <div className="rounded-xl bg-white p-4">

        <p className="text-sm text-gray-500">
          Will Mark LUNAS
        </p>

        <p className="mt-2 text-2xl font-bold text-red-600">

          {
            preview.will_mark_lunas
          }

        </p>
      </div>

      <div className="rounded-xl bg-white p-4">

        <p className="text-sm text-gray-500">
          Target Lembar
        </p>

        <p className="mt-2 text-2xl font-bold">

          {
            preview.target_lembar.join(
              ', '
            )
          }

        </p>
      </div>

    </div>

  </div>
)}

        {/* ACTION */}

        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full rounded-2xl bg-black px-6 py-4 text-lg font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >

          {loading
            ? 'Generating Preview...'
            : 'Generate Upload Preview'}

        </button>

        {preview && (

  <button
    onClick={processUpload}
    disabled={loading}
    className="mt-6 w-full rounded-2xl bg-red-600 px-6 py-4 text-lg font-bold text-white hover:bg-red-700 disabled:opacity-50"
  >

    {loading
      ? 'Processing Upload...'
      : 'CONFIRM UPDATE'}

  </button>
)}

      </div>
    </main>
  );
}
