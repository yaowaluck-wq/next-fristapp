interface Greeting {
  name: string;
  course: string;
}

const greeting: Greeting = {
  name: "หลักสูตรอบรม Upskill - Reskill",
  course: "Sofware Developer",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1>{greeting.name}</h1>
      <h2>{greeting.course}</h2>
    </main>
  );
}
