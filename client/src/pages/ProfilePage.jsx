import { useAuth } from "../hooks/useAuth";

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <section>
      <h1>Мои брони</h1>
      <p>Здравствуйте, {user.name}!</p>
    </section>
  );
}
