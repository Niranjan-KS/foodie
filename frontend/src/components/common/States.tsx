import { LoaderCircle, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
export const Loading = ({ text = 'Loading...' }: { text?: string }) => (
  <div className="state">
    <LoaderCircle className="spin" />
    <p>{text}</p>
  </div>
);
export const Empty = ({ title, action }: { title: string; action?: string }) => (
  <div className="state">
    <UtensilsCrossed />
    <h3>{title}</h3>
    {action && (
      <Link className="btn btn-primary" to="/restaurants">
        {action}
      </Link>
    )}
  </div>
);
