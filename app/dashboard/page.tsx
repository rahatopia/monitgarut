'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';


function SummaryPanel({
  title,

  leftTitle,
  leftValue,
  leftDetails,
  leftLink,

  middleTitle,
  middleValue,
  middleDetails,
  middleLink,

  rightTitle,
  rightValue,

}: any) {

  return (

    <div className="rounded-2xl bg-white p-6 shadow">

      <h2 className="mb-6 text-2xl font-bold">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">

        {/* LEFT */}

        <div className="flex flex-col justify-between">

          <div>

            <p className="text-gray-500">
              {leftTitle}
            </p>

            <h3 className="mt-2 text-4xl font-bold">
              {leftValue}
            </h3>

            <div className="mt-4 space-y-2 text-sm text-gray-500">

              {leftDetails?.map(
                (
                  item: any,
                  index: number
                ) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    <span>
                      {item.label}
                    </span>

                    <span>
                      {item.value}
                    </span>

                  </div>
                )
              )}

            </div>

          </div>

          {leftLink && (

            <Link
              href={leftLink}
              className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              View Customers →
            </Link>

          )}

        </div>

        {/* MIDDLE */}

        <div className="flex flex-col justify-between border-y py-6 md:border-x md:border-y-0 md:px-6 md:py-0">

          <div>

            <p className="text-gray-500">
              {middleTitle}
            </p>

            <h3 className="mt-2 text-4xl font-bold text-red-600">
              {middleValue}
            </h3>

            <div className="mt-4 space-y-2 text-sm text-gray-500">

              {middleDetails?.map(
                (
                  item: any,
                  index: number
                ) => (

                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >

                    <span>
                      {item.label}
                    </span>

                    <span>
                      {item.value}
                    </span>

                  </div>
                )
              )}

            </div>

          </div>

          {middleLink && (

            <Link
              href={middleLink}
              className="mt-6 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              View Customers →
            </Link>

          )}

        </div>

        {/* RIGHT */}

        <div>

          <p className="text-gray-500">
            {rightTitle}
          </p>

          <h3 className="mt-2 text-5xl font-bold">
            {rightValue}
          </h3>

        </div>

      </div>

    </div>
  );
}

export default function DashboardPage() {

const router = useRouter();

const [user, setUser] = useState<any>(null);
const [summary, setSummary] = useState<any>(null);

const fetchSummary = async (userData: any) => {

try {


const response = await fetch(
  process.env.NEXT_PUBLIC_API_URL!,
  {
    method: 'POST',
    headers: {
      'Content-Type':
        'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'summary',
      role: userData.role,
      username: userData.username,
      unitup: userData.unitup,
    }),
  }
);

const result = await response.json();

console.log(result);

if (result.success) {
  setSummary(result.summary);
}


} catch (error) {


console.error(error);


}
};


useEffect(() => {

  const storedUser =
    localStorage.getItem(
      'user'
    );

  if (!storedUser) {

    router.push('/');

    return;
  }

  const parsedUser =
    JSON.parse(storedUser);

  setUser(parsedUser);

  // FIRST LOAD
  fetchSummary(parsedUser);

  // AUTO REFRESH
  const interval =
    setInterval(() => {

      fetchSummary(
        parsedUser
      );

    }, 60000);

  return () =>
    clearInterval(interval);

}, []);

const logout = () => {


localStorage.removeItem('user');

router.push('/');


};

if (!user) {
return null;
}

const formatCurrency = (
value: number
) => {

return new Intl.NumberFormat(
'id-ID',
{
style: 'currency',
currency: 'IDR',
maximumFractionDigits: 0,
}
).format(value);
};


return ( <main className="min-h-screen bg-gray-100 p-6">


  <div className="mx-auto max-w-7xl space-y-6">

    <div className="flex items-center justify-between rounded-2xl bg-white p-6 shadow">

      <div>
      

        <h1 className="text-2xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome, {user.nama}
        </p>


      </div>
  <button
    onClick={() =>
      router.push('/upload')
    }
    className="
      px-5
      py-2
      rounded-lg
      bg-black
      text-white
    "
  >
    Upload
  </button>
      <button
        onClick={logout}
        className="rounded-lg bg-red-500 px-4 py-2 text-white"
      >
        Logout
      </button>

    </div>

    <div className="grid gap-4 md:grid-cols-4">

      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="text-gray-500">
          Role
        </h2>

        <p className="mt-2 text-2xl font-bold">
          {user.role}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="text-gray-500">
          Username
        </h2>

        <p className="mt-2 text-2xl font-bold">
          {user.username}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="text-gray-500">
          KORWIL
        </h2>

        <p className="mt-2 text-2xl font-bold">
          {user.korwil}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow">
        <h2 className="text-gray-500">
          UNITUP
        </h2>

        <p className="mt-2 text-2xl font-bold">
          {user.unitup}
        </p>

        
      </div>


    </div>
    
    {summary && (

  <div className="space-y-6">

    {/* OPERATIONAL */}

    <SummaryPanel

      title="Operational Summary"

      leftTitle="Total Customers"

      leftValue={
        summary.total_customers_awal || 0
      }

      leftLink="/customers"

      leftDetails={[
        {
          label: '1 Lembar',
          value:
            summary.lembar_1_awal || 0,
        },
        {
          label: '2 Lembar',
          value:
            summary.lembar_2_awal || 0,
        },
        {
          label: '3 Lembar',
          value:
            summary.lembar_3_awal || 0,
        },
      ]}

      

      middleTitle="Belum Lunas"

      middleValue={
        summary.total_customers || 0
      }

      middleLink="/customers?status=BELUM_LUNAS"

      middleDetails={[

  {
    label: (
      <Link
        href="/customers?lembar=1"
        className="text-blue-600 hover:underline"
      >
        1 Lembar
      </Link>
    ),

    value:
      summary.lembar_1 || 0,
  },

  {
    label: (
      <Link
        href="/customers?lembar=2"
        className="text-blue-600 hover:underline"
      >
        2 Lembar
      </Link>
    ),

    value:
      summary.lembar_2 || 0,
  },

  {
    label: (
      <Link
        href="/customers?lembar=3"
        className="text-blue-600 hover:underline"
      >
        3 Lembar
      </Link>
    ),

    value:
      summary.lembar_3 || 0,
  },
]}


      rightTitle="Achievement"

      rightValue={`${summary.sla_achievement || 0}%`}
    />

    {/* FINANCIAL */}

    <SummaryPanel

      title="Financial Summary"

      leftTitle="Total RPPTL"

      leftValue={formatCurrency(
        summary.total_rpptl_awal || 0
      )}

      leftDetails={[
        {
          label: '1 Lembar',
          value: formatCurrency(
            summary.rpptl_1_awal || 0
          ),
        },
        {
          label: '2 Lembar',
          value: formatCurrency(
            summary.rpptl_2_awal || 0
          ),
        },
        {
          label: '3 Lembar',
          value: formatCurrency(
            summary.rpptl_3_awal || 0
          ),
        },
      ]}

      middleTitle="Outstanding RPPTL"

      middleValue={formatCurrency(
        summary.total_rpptl || 0
      )}

      middleLink="/customers?status=BELUM_LUNAS"

      middleDetails={[
        {
          label: '1 Lembar',
          value: formatCurrency(
            summary.rpptl_1 || 0
          ),
        },
        {
          label: '2 Lembar',
          value: formatCurrency(
            summary.rpptl_2 || 0
          ),
        },
        {
          label: '3 Lembar',
          value: formatCurrency(
            summary.rpptl_3 || 0
          ),
        },
      ]}

      rightTitle="SLA"

      rightValue={`${summary.sla_achievement || 0}%`}
    />

    {/* SEGMENTASI */}

    <div className="rounded-2xl bg-white p-6 shadow">

  <h2 className="mb-6 text-2xl font-bold">
    Segmentasi Summary
  </h2>

  <div className="grid grid-cols-1 gap-6 md:grid-cols-5">

    {/* JANJI BAYAR */}

    <div>

      <p className="text-gray-500">
        JANJI BAYAR
      </p>

      <h3 className="mt-2 text-4xl font-bold">
        {
          summary.segmentasi?.[
            'JANJI BAYAR'
          ]?.total || 0
        }
      </h3>

      <div className="mt-4 space-y-1 text-sm text-gray-500">

        <p>

          1 Lembar :
          {' '}

          <Link
            href="/customers?segmentasi=JANJI%20BAYAR&lembar=1"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'JANJI BAYAR'
              ]?.l1 || 0
            }
          </Link>

        </p>

        <p>
          2 Lembar :
          {' '}
          <Link
            href="/customers?segmentasi=JANJI%20BAYAR&lembar=2"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'JANJI BAYAR'
              ]?.l2 || 0
            }
          </Link>
        </p>

        <p>
          3 Lembar :
          {' '}
          <Link
            href="/customers?segmentasi=JANJI%20BAYAR&lembar=3"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'JANJI BAYAR'
              ]?.l3 || 0
            }
          </Link>
        </p>

        <Link
          href="/customers?segmentasi=JANJI%20BAYAR"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          View Customers →
        </Link>

      </div>

    </div>

    {/* OKNUM */}

    <div className="md:border-l md:pl-6">

      <p className="text-gray-500">
        OKNUM
      </p>

      <h3 className="mt-2 text-4xl font-bold text-black-600">
        {
          summary.segmentasi?.[
            'OKNUM'
          ]?.total || 0
        }
      </h3>

      <div className="mt-4 space-y-1 text-sm text-gray-500">

        <p>
          1L :
          {' '}
          <Link
            href="/customers?segmentasi=OKNUM&lembar=1"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'OKNUM'
              ]?.l1 || 0
            }
          </Link>
        </p>

        <p>
          2L :
          {' '}
          <Link
            href="/customers?segmentasi=OKNUM&lembar=2"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'OKNUM'
              ]?.l2 || 0
            }
          </Link>
        </p>

        <p>
          3L :
          {' '}
          <Link
            href="/customers?segmentasi=OKNUM&lembar=3"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'OKNUM'
              ]?.l3 || 0
            }
          </Link>
        </p>

        <Link
          href="/customers?segmentasi=OKNUM"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          View Customers →
        </Link>

      </div>

    </div>

    {/* RUMAH KOSONG */}

    <div className="md:border-l md:pl-6">

      <p className="text-gray-500">
        RUMAH KOSONG
      </p>

      <h3 className="mt-2 text-4xl font-bold">
        {
          summary.segmentasi?.[
            'RUMAH KOSONG'
          ]?.total || 0
        }
      </h3>

      <div className="mt-4 space-y-1 text-sm text-gray-500">

        <p>
          1L :
          {' '}
          <Link
            href="/customers?segmentasi=RUMAH%20KOSONG&lembar=1"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'RUMAH KOSONG'
              ]?.l1 || 0
            }
          </Link>
        </p>

        <p>
          2L :
          {' '}
          <Link
            href="/customers?segmentasi=RUMAH%20KOSONG&lembar=2"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'RUMAH KOSONG'
              ]?.l2 || 0
            }
          </Link>
        </p>

        <p>
          3L :
          {' '}
          <Link
            href="/customers?segmentasi=RUMAH%20KOSONG&lembar=3"
            className="text-blue-600 hover:underline"
          >
            {
              summary.segmentasi?.[
                'RUMAH KOSONG'
              ]?.l3 || 0
            }
          </Link>
        </p>

        <Link
          href="/customers?segmentasi=RUMAH%20KOSONG"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          View Customers →
        </Link>

      </div>

    </div>

    {/* PADAM */}

    <div className="md:border-l md:pl-6">

      <p className="text-gray-500">
        PADAM
      </p>

      <h3 className="mt-2 text-4xl font-bold">
        {
          summary.segmentasi?.[
            'PADAM'
          ]?.total || 0
        }
      </h3>

      <div className="mt-4 space-y-1 text-sm text-gray-500">

        <p>
          1L :
          {' '}
          <Link
          href="/customers?segmentasi=PADAM&lembar=1"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'PADAM'
            ]?.l1 || 0
          }
        </Link>
        </p>

        <p>
          2L :
          {' '}
          <Link
          href="/customers?segmentasi=PADAM&lembar=2"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'PADAM'
            ]?.l2 || 0
          }
        </Link>
        </p>

        <p>
          3L :
          {' '}
          <Link
          href="/customers?segmentasi=PADAM&lembar=3"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'PADAM'
            ]?.l3 || 0
          }
        </Link>
        </p>

        <Link
          href="/customers?segmentasi=PADAM"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          View Customers →
        </Link>

      </div>

    </div>

    {/* BELUM TERSEGMENTASI */}

    <div className="md:border-l md:pl-6">

      <p className="text-gray-500">
        BELUM TERSEGMENTASI
      </p>

      <h3 className="mt-2 text-4xl font-bold">
        {
          summary.segmentasi?.[
            'BELUM DIISI'
          ]?.total || 0
        }
      </h3>

      <div className="mt-4 space-y-1 text-sm text-gray-500">

        <p>
          1L :
          {' '}
          <Link
          href="/customers?segmentasi=BELUM%20DIISI&lembar=1"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'BELUM DIISI'
            ]?.l1 || 0
          }
        </Link>
        </p>

        <p>
          2L :
          {' '}
          <Link
          href="/customers?segmentasi=BELUM%20DIISI&lembar=2"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'BELUM DIISI'
            ]?.l2 || 0
          }
        </Link>
        </p>

        <p>
          3L :
          {' '}
          <Link
          href="/customers?segmentasi=BELUM%20DIISI&lembar=3"
          className="text-blue-600 hover:underline"
        >
          {
            summary.segmentasi?.[
              'BELUM DIISI'
            ]?.l3 || 0
          }
        </Link>
        </p>
        <Link
          href="/customers?segmentasi=BELUM%20DIISI"
          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
        >
          View Customers →
        </Link>

      </div>

    </div>

  </div>

</div>

  </div>

)}


  </div>
 
</main>


);
}
