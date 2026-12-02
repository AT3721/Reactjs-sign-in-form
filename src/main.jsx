import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import image from './assets/profile.jpg'

const root = ReactDOM.createRoot(document.getElementById('root'));



root.render(
  <>
    <div className="signin-wrapper d-flex align-items-center text-center">
      <form className="form-signin">
        <img
          className="mb-4 rounded-circle"
          src={image}
          alt="Logo"
          width="72"
          height="72"
        />
        <h1 className="h3 mb-3 fw-normal">Please sign in</h1>

        <div className="form-floating">
          <input
            type="email"
            className="form-control"
            id="floatingInput"
            placeholder="name@example.com"
          />
          <label htmlFor="floatingInput">Email address</label>
        </div>

        <div className="form-floating">
          <input
            type="password"
            className="form-control"
            id="floatingPassword"
            placeholder="Password"
          />
          <label htmlFor="floatingPassword">Password</label>
        </div>

        <div className="form-check text-start my-3">
          <input
            className="form-check-input"
            type="checkbox"
            value="remember-me"
            id="rememberMe"
          />
          <label className="form-check-label" htmlFor="rememberMe">
            Remember me
          </label>
        </div>

        <button className="w-100 btn btn-lg btn-primary" type="submit">
          Sign in
        </button>

        <p className="mt-5 mb-3 text-muted">&copy; 2026</p>
      </form>

    </div>
  </>
);