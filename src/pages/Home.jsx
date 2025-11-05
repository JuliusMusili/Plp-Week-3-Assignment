

import Card from "src/components/Card";
import Button from "../components/Button";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="max-w-xl mx-auto">
      <Card title="Welcome to the React Task App">
        <p className="mb-4">
          Manage your daily tasks, stay organized and track progress easily.
        </p>
        <Link to="/tasks">
          <Button variant="primary">Go to Task Manager</Button>
        </Link>
      </Card>
    </div>
  );
}

