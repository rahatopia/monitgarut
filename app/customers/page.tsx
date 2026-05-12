'use client';

import {
  useEffect,
  useState,
} from 'react';

import {
  useSearchParams,
} from 'next/navigation';

import {
  Suspense
} from 'react';

function CustomersContent() {

    const searchParams =
  useSearchParams();

  const [customers, setCustomers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [page, setPage] =
    useState(1);

  const [totalPages, setTotalPages] =
    useState(1);

  const [search, setSearch] =
    useState('');

  const [lembar, setLembar] =
  useState(
    searchParams.get('lembar') || ''
  );

  const [segmentasi, setSegmentasi] =
  useState(
    searchParams.get(
      'segmentasi'
    ) || ''
  );

  const [status, setStatus] =
  useState(
    searchParams.get('status') || ''
  );

  const [
  selectedCustomer,
  setSelectedCustomer,
  ] = useState<any>(null);

  const [
  editSegmentasi,
  setEditSegmentasi,
  ] = useState('');

  const [
  janjiBayarDate,
  setJanjiBayarDate,
  ] = useState('');

  const [
  notification,
  setNotification,
  ] = useState('');

  const [
  notes,
  setNotes,
  ] = useState('');

const [
  activities,
  setActivities,
  ] = useState<any[]>([]);

const fetchActivity =
  async (idpel: string) => {

    try {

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
                'get-activity',

              unitup:
                user.unitup,

              idpel,
            }),
          }
        );

      const result =
        await response.json();

      if (result.success) {

        setActivities(
          result.activities
        );
      }

    } catch (error) {

      console.error(error);
    }
  };

  useEffect(() => {

  fetchCustomers();

  }, [page]);

  const fetchCustomers =
    async () => {

      try {

        setLoading(true);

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
                    'getCustomers',

                role:
                    user.role,

                username:
                    user.username,

                unitup:
                    user.unitup,

                page,

                limit: 20,

                search,

                lembar,

                segmentasi,

                status,
                }),
            }
          );

        const result =
          await response.json();

        if (result.success) {

          setCustomers(
            result.customers
          );

          setTotalPages(
            result.total_pages
          );
        }

      } catch (error) {

        console.error(error);

      } finally {

        setLoading(false);
      }
    };

    const updateSegmentasi =
  async () => {

    console.log(
      'SAVE CLICKED'
    );

    try {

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
                'update-segmentasi',

              role:
                user.role,

              username:
                user.username,

              unitup:
                user.unitup,

              idpel:
                selectedCustomer.idpel,

              segmentasi:
                editSegmentasi,

              tgl_janji_bayar:
                janjiBayarDate,

                notes,
            }),
          }
        );

      const result =
        await response.json();

      console.log(result);

      if (result.success) {

  const updatedIdpel =
    selectedCustomer.idpel;

  setNotification(
  'Segmentasi updated'
  );

  setTimeout(() => {

  setNotification('');

  }, 3000);

  setCustomers((prev: any) =>

    prev.map((item: any) => {

      if (
        item.idpel ===
        updatedIdpel
      ) {

        return {

          ...item,

          segmentasi:
            editSegmentasi,

          tgl_janji_bayar:
            janjiBayarDate,
        };
      }

      return item;
    })
  );

  setSelectedCustomer(
    null
  );

  } else {

  setNotification(

  result.message ||

  'Update failed'
  );

  setTimeout(() => {

  setNotification('');

  }, 3000);
  }

    } catch (error) {

      console.error(error);

      alert(
        'Update failed'
      );
    }
  };
  

  return (

    <main className="min-h-screen bg-gray-100 p-6">

        {notification && (

  <div className="fixed right-4 top-4 z-[9999] rounded-xl bg-black px-6 py-4 text-white shadow-2xl">

    {notification}

  </div>
)}

      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        {/* HEADER */}

<div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

  <div>

    <h1 className="text-3xl font-bold">
      Customers
    </h1>

    <p className="mt-1 text-gray-500">
      Monitoring Tunggakan
    </p>

  </div>

  <div className="flex items-center gap-3">

    <button
      onClick={() => {
        window.location.href =
          '/dashboard';
      }}
      className="rounded-lg border bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50"
    >
      ← Dashboard
    </button>

    <button
      onClick={() => {

        localStorage.removeItem(
          'user'
        );

        window.location.href = '/';
      }}
      className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
    >
      Logout
    </button>

  </div>

</div>

        {/* FILTER */}

        <div className="mb-6 grid grid-cols-1 gap-4 rounded-2xl bg-white p-4 shadow md:grid-cols-4">

          <input
            type="text"
            placeholder="Search IDPEL / Nama"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            className="rounded-lg border p-3"
          />

          <select
            value={lembar}
            onChange={(e) => {

            setLembar(
                e.target.value
            );

            setPage(1);
            }}
            className="rounded-lg border p-3"
          >

            <option value="">
              All Lembar
            </option>

            <option value="1">
              1 Lembar
            </option>

            <option value="2">
              2 Lembar
            </option>

            <option value="3">
              3 Lembar
            </option>

          </select>

          <select
            value={segmentasi}
            onChange={(e) => {

            setSegmentasi(
                e.target.value
            );

            setPage(1);
            }}
            className="rounded-lg border p-3"
          >

            <option value="">
              All Segmentasi
            </option>

            <option value="JANJI BAYAR">
              JANJI BAYAR
            </option>

            <option value="OKNUM">
              OKNUM
            </option>

            <option value="RUMAH KOSONG">
              RUMAH KOSONG
            </option>

            <option value="PADAM">
              PADAM
            </option>

          </select>

          <button
            onClick={() => {

            fetchCustomers();
            }}
            className="rounded-lg bg-black p-3 text-white"
          >
            Search
          </button>

        </div>

        {/* TABLE */}

        <div className="overflow-x-auto rounded-2xl bg-white shadow">

          <table className="min-w-full">

            <thead className="bg-gray-50">

              <tr>

                <th className="p-4 text-left">
                  IDPEL
                </th>

                <th className="p-4 text-left">
                  NAMA
                </th>

                <th className="p-4 text-left">
                  LEMBAR
                </th>

                <th className="p-4 text-left">
                  RPPTL
                </th>

                <th className="p-4 text-left">
                  SEGMENTASI
                </th>

                <th className="p-4 text-left">
                  RBM
                </th>

              </tr>

            </thead>

            <tbody>

              {loading ? (

                <tr>

                  <td
                    colSpan={6}
                    className="p-6 text-center"
                  >
                    Loading...
                  </td>

                </tr>

              ) : customers.length === 0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="p-6 text-center"
                  >
                    No Data
                  </td>

                </tr>

              ) : (

                customers.map(
                  (
                    customer: any,
                    index
                  ) => (

                    <tr
                        key={index}
                        onClick={() => {

                            setSelectedCustomer(
                                customer
                            );

                            setEditSegmentasi(
                                customer.segmentasi ||
                                'BELUM DIISI'
                            );

                            setJanjiBayarDate(
                            customer.tgl_janji_bayar || ''
                            );

                            fetchActivity(
                            customer.idpel
                            );
                            }}
                        className="cursor-pointer border-t hover:bg-gray-100"
                        >

                      <td className="p-4">
                        {
                          customer.idpel
                        }
                      </td>

                      <td className="p-4">
                        {
                          customer.nama
                        }
                      </td>

                      <td className="p-4">
                        {
                          customer.lembar
                        }
                      </td>

                      <td className="p-4">
                        {Number(
                          customer.rpptl || 0
                        ).toLocaleString(
                          'id-ID'
                        )}
                      </td>

                      <td className="p-4">
                        {
                          customer.segmentasi ||
                          '-'
                        }
                      </td>

                      <td className="p-4">
                        {
                          customer.rbm
                        }
                      </td>

                    </tr>
                  )
                )

              )}

            </tbody>

          </table>

        </div>

    {selectedCustomer && (

  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">

        <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">

      <div className="mb-6 flex items-center justify-between">

        <h2 className="text-2xl font-bold">
          Customer Detail
        </h2>

        <button
          onClick={() =>
            setSelectedCustomer(null)
          }
          className="rounded-lg bg-red-500 px-4 py-2 text-white"
        >
          Close
        </button>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <div>
          <p className="text-sm text-gray-500">
            IDPEL
          </p>

          <p className="font-semibold">
            {
              selectedCustomer.idpel
            }
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Nama
          </p>

          <p className="font-semibold">
            {
              selectedCustomer.nama
            }
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Lembar
          </p>

          <p className="font-semibold">
            {
              selectedCustomer.lembar
            }
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            RPPTL
          </p>

          <p className="font-semibold">
            Rp{' '}
            {Number(
              selectedCustomer.rpptl || 0
            ).toLocaleString('id-ID')}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">
            Segmentasi
          </p>

          <select
            value={editSegmentasi}
            onChange={(e) =>
                setEditSegmentasi(
                e.target.value
                )
            }
            className="w-full rounded-lg border p-2"
            >

            <option value="BELUM DIISI">
                BELUM DIISI
            </option>

            <option value="JANJI BAYAR">
                JANJI BAYAR
            </option>

            <option value="OKNUM">
                OKNUM
            </option>

            <option value="RUMAH KOSONG">
                RUMAH KOSONG
            </option>

            <option value="PADAM">
                PADAM
            </option>

            </select>
        </div>

         {editSegmentasi ===
        'JANJI BAYAR' && (

        <div className="mt-4">

            <p className="mb-2 text-sm text-gray-500">
            Tanggal Janji Bayar
            </p>

            <input
            type="date"
            value={janjiBayarDate}
            onChange={(e) =>
                setJanjiBayarDate(
                e.target.value
                )
            }
            className="w-full rounded-lg border p-2"
            />
            <div className="mt-4">
        </div>
        </div>
        )}

      </div>

        <div>

        <p className="mb-2 text-sm text-gray-500">
            Catatan
        </p>

        <textarea
            value={notes}
            onChange={(e) =>
            setNotes(
                e.target.value
            )
            }
            rows={4}
            className="w-full rounded-lg border p-3"
            placeholder="Input catatan..."
        />
        </div>

        <div className="mt-6">

  <h3 className="mb-4 text-lg font-bold">
    Activity History
  </h3>

  <div className="space-y-3">

    {activities.map(
      (
        activity,
        index
      ) => (

        <div
          key={index}
          className="rounded-xl border p-4"
        >

          <div className="flex items-center justify-between">

            <p className="font-semibold">
              {
                activity.action
              }
            </p>

            <p className="text-sm text-gray-500">
              {
                activity.username
              }
            </p>

          </div>

          <p className="mt-2 text-sm text-gray-700">
            {
              activity.notes ||
              '-'
            }
          </p>

          <p className="mt-2 text-xs text-gray-400">
            {new Date(
              activity.timestamp
            ).toLocaleString(
              'id-ID'
            )}
          </p>

        </div>
      )
    )}

  </div>

</div>

            <div className="mt-6 flex justify-end">

        <button
            onClick={updateSegmentasi}
            className="rounded-lg bg-black px-6 py-3 text-white"
        >
            Save Segmentasi
        </button>

        </div>

    </div>


  </div>
)}

        {/* PAGINATION */}

        <div className="mt-6 flex items-center justify-center gap-4">

          <button
            disabled={page === 1}
            onClick={() =>
              setPage(page - 1)
            }
            className="rounded-lg border bg-white px-4 py-2 disabled:opacity-50"
          >
            Prev
          </button>

          <p>
            Page {page} / {totalPages}
          </p>

          <button
            disabled={
              page === totalPages
            }
            onClick={() =>
              setPage(page + 1)
            }
            className="rounded-lg border bg-white px-4 py-2 disabled:opacity-50"
          >
            Next
          </button>

        </div>

      </div>

    </main>
  );
}

export default function CustomersPage() {

  return (

    <Suspense fallback={<div>Loading...</div>}>

      <CustomersContent />

    </Suspense>
  );
}