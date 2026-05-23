// app/page.tsx
interface Post {
    id: number;
    title: string;
    content: string;
    created_at: string;
}

interface ApiResponse {
    success: boolean;
    data?: Post[];
    error?: string;
}

export default async function Home() {
    let posts: Post[] = [];
    let error: string | null = null;
    
    try {
        const res = await fetch('http://localhost:3000/api/posts', {
            cache: 'no-store'
        });
        const result: ApiResponse = await res.json();
        
        if (result.success && result.data) {
            posts = result.data;
        } else {
            error = result.error || '获取数据失败';
        }
    } catch (err) {
        error = err instanceof Error ? err.message : '网络错误';
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>📝 我的动态网站</h1>
            <p>数据来自本地 MySQL 数据库</p>
            
            {error && (
                <div style={{ color: 'red', padding: '10px', background: '#ffeeee', borderRadius: '8px' }}>
                    错误: {error}
                </div>
            )}
            
            {!error && posts.length === 0 && (
                <p>暂无文章，请先在数据库中添加。</p>
            )}
            
            {!error && posts.map((post) => (
                <div key={post.id} style={{
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '16px',
                    marginBottom: '16px'
                }}>
                    <h2>{post.title}</h2>
                    <p>{post.content}</p>
                    <small style={{ color: '#666' }}>
                        发布时间: {new Date(post.created_at).toLocaleString()}
                    </small>
                </div>
            ))}
        </div>
    );
}