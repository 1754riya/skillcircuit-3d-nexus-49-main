import { useEffect, useState } from 'react';
import Header from '@/components/layout/Header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { Platform, getUserPlatformConnections, upsertPlatformConnection } from '@/integrations/analytics/fetchers';

export default function Profile() {
  const { user } = useAuth();
  const [saving, setSaving] = useState(false);
  const [usernames, setUsernames] = useState<Record<Platform, string>>({
    github: '',
    leetcode: '',
    codeforces: '',
    codechef: '',
  });

  useEffect(() => {
    if (!user) return;
    let ignore = false;
    (async () => {
      const conns = await getUserPlatformConnections(user.id);
      if (ignore) return;
      const next: Record<Platform, string> = { github: '', leetcode: '', codeforces: '', codechef: '' };
      conns.forEach(c => { next[c.platform] = c.username || ''; });
      setUsernames(next);
    })();
    return () => { ignore = true; };
  }, [user]);

  const saveAll = async () => {
    if (!user) return;
    setSaving(true);
    try {
      const list: Platform[] = ['github','leetcode','codeforces','codechef'];
      await Promise.all(list.map(p => upsertPlatformConnection(user.id!, { platform: p, username: usernames[p] })));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Card className="hover-glow">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Connect your coding platform accounts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {(['github','leetcode','codeforces','codechef'] as Platform[]).map((p) => (
                <div key={p} className="space-y-2">
                  <Label className="capitalize">{p}</Label>
                  <Input
                    placeholder={`${p} username`}
                    value={usernames[p]}
                    onChange={(e) => setUsernames(prev => ({ ...prev, [p]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <Button onClick={saveAll} disabled={saving || !user}>
                {saving ? 'Saving…' : 'Save'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}


