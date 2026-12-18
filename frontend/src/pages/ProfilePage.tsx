import { Mail, Phone, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
export function ProfilePage() {
  const { user } = useAuth();
  return (
    <section className="section page-top">
      <div className="profile-card">
        <span className="profile-avatar">
          <UserRound />
        </span>
        <span className="eyebrow">Your profile</span>
        <h1>{user?.name}</h1>
        <p>
          <Mail /> {user?.email}
        </p>
        <p>
          <Phone /> {user?.phone}
        </p>
        <span className="status">{user?.role}</span>
      </div>
    </section>
  );
}
