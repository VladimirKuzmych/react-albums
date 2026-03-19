export function LoginPage() {
    return (
        <div>
            <h1>Login</h1>
            <form>
                <div>
                    <label htmlFor="email">Email</label>
                    <input id="email" type="email" placeholder="you@example.com" />
                </div>
                <div>
                    <label htmlFor="password">Password</label>
                    <input id="password" type="password" placeholder="••••••••" />
                </div>
                <button type="submit">Sign in</button>
            </form>
        </div>
    );
}
