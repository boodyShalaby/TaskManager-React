import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TaskManagerClient } from '../api/client';
import { AUDIENCES } from '../types/api';

describe('TaskManagerClient', () => {
  const mockGetToken = vi.fn();
  let client: TaskManagerClient;

  beforeEach(() => {
    vi.clearAllMocks();
    client = new TaskManagerClient(mockGetToken);
    
    // Mock global fetch
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true }),
    });
  });

  it('requests the correct audience for Tasks', async () => {
    mockGetToken.mockResolvedValue('mock-task-token');
    
    await client.tasks.getAll();
    
    expect(mockGetToken).toHaveBeenCalledWith({
      authorizationParams: { audience: AUDIENCES.tasks }
    });
  });

  it('requests the correct audience for Categories', async () => {
    mockGetToken.mockResolvedValue('mock-cat-token');
    
    await client.categories.getAll();
    
    expect(mockGetToken).toHaveBeenCalledWith({
      authorizationParams: { audience: AUDIENCES.categories }
    });
  });

  it('injects the Bearer token into the Authorization header', async () => {
    mockGetToken.mockResolvedValue('test-token-123');
    
    await client.users.getMe();
    
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/users/me'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-token-123'
        })
      })
    );
  });

  it('throws an error on unauthorized response (401)', async () => {
    mockGetToken.mockResolvedValue('valid-token');
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      text: async () => 'Unauthorized',
    });
    
    await expect(client.tasks.getAll()).rejects.toThrow('Unauthorized');
  });

  it('handles 204 No Content correctly', async () => {
    mockGetToken.mockResolvedValue('valid-token');
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 204,
    });
    
    const result = await client.tasks.delete('123');
    expect(result).toBeNull();
  });
});
