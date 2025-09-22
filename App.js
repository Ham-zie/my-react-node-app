import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import UserAuth from './components/UserAuth';

const App = () => {
  return (
    <Router>
      <div>
        <h1>My React Node App</h1>
        <Switch>
          <Route path="/" exact>
            <h2>Welcome to the App</h2>
          </Route>
          <Route path="/auth" component={UserAuth} />
        </Switch>
      </div>
    </Router>
  );
};

export default App;