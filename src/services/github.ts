export const GITHUB_API_URL = "https://api.github.com";

// Helper to check if a token is valid
export async function validateToken(token: string) {
  try {
    const response = await fetch(`${GITHUB_API_URL}/user`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github.v3+json",
      },
    });
    return response.ok;
  } catch (error) {
    return false;
  }
}

// In a real application, you would add functions here to:
// 1. Fetch files (GET /repos/{owner}/{repo}/contents/{path})
// 2. Update files (PUT /repos/{owner}/{repo}/contents/{path})
// 3. Delete files (DELETE /repos/{owner}/{repo}/contents/{path})
// 
// For this frontend implementation, the service handles authentication verification.
