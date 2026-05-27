# TODO

## Frontend-Backend connection fix (Angular -> ASP.NET Core)
1. Update `frontend/src/environments/environment.development.ts` to use backend port `64698`.
2. Ensure Angular request URL is `/api/auth/register-patient` (via `auth.service.ts`).
3. Improve `register.component.ts` error logging (status + response body).
4. Review backend `Program.cs` CORS policy and ensure it allows Angular origin from `Cors:AllowedOrigins`.
5. Verify backend is actually listening on `http://localhost:64698`.
6. Run end-to-end test: Angular UI -> API -> SQL insert.


