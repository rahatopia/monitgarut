'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function LoginPage() {
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [loading, setLoading] = useState(false);
const router = useRouter();


const handleLogin = async () => {
try {
setLoading(true);


  console.log(process.env.NEXT_PUBLIC_API_URL);

  const response = await fetch(
    process.env.NEXT_PUBLIC_API_URL!,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'login',
        username,
        password,
      }),
    }
  );

  const result = await response.json();

  console.log(result);

  if (result.success) {
    localStorage.setItem(
      'user',
      JSON.stringify(result.user)
    );

    router.push('/dashboard');
  } else {
    alert(result.message);
  }

} catch (error) {

  console.error(error);

  alert('Login failed');

} finally {

  setLoading(false);

}


};

return ( <main className="min-h-screen flex items-center justify-center bg-gray-100"> <div className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow">


    <h1 className="text-center text-2xl font-bold">
      Monitoring Tunggakan
    </h1>

    <input
      type="text"
      placeholder="Username"
      className="w-full rounded-lg border p-3"
      value={username}
      onChange={(e) =>
        setUsername(e.target.value)
      }
    />

    <input
      type="password"
      placeholder="Password"
      className="w-full rounded-lg border p-3"
      value={password}
      onChange={(e) =>
        setPassword(e.target.value)
      }
    />

    <button
      onClick={handleLogin}
      disabled={loading}
      className="w-full rounded-lg bg-black p-3 text-white disabled:opacity-50"
    >
      {loading ? 'Loading...' : 'Login'}
    </button>

  </div>
</main>


);
}
