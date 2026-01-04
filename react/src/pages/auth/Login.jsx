import { useForm } from 'react-hook-form'
import { Link } from 'react-router'

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async data => {
    console.log('Login Data:', data)
    // call login API here
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h2>Login</h2>

      <div>
        <label>Email</label>
        <input
          type='email'
          {...register('email', {
            required: 'Email is required',
          })}
        />
        {errors.email && <p>{errors.email.message}</p>}
      </div>

      <div>
        <label>Password</label>
        <input
          type='password'
          {...register('password', {
            required: 'Password is required',
            minLength: {
              value: 6,
              message: 'Minimum 6 characters',
            },
          })}
        />
        {errors.password && <p>{errors.password.message}</p>}
      </div>

      <button type='submit' disabled={isSubmitting}>
        Login
      </button>

      <div>
        Not a User? <Link to='/auth/register'>Register here</Link>
      </div>
    </form>
  )
}

export default Login
