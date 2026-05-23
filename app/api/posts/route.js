// app/api/posts/route.js
import { NextResponse } from 'next/server';
import mysql from 'mysql2/promise';  // 使用 promise 版本，更方便

// 创建数据库连接配置（根据你的实际情况修改）
const dbConfig = {
    host: 'localhost',      // 本机 MySQL
    port: 3306,             // 默认端口
    user: 'root',           // 你的 MySQL 用户名
    password: 'root',    // ⚠️ 改成你自己的 MySQL 密码
    database: 'mywebsite',  // 数据库名
};

export async function GET() {
    let connection;
    try {
        // 建立数据库连接
        connection = await mysql.createConnection(dbConfig);
        
        // 查询所有文章，按 id 倒序（最新的在前面）
        const [rows] = await connection.execute(
            'SELECT id, title, content, created_at FROM posts ORDER BY id DESC'
        );
        
        // 返回 JSON 格式的数据
        return NextResponse.json({
            success: true,
            data: rows,
        });
        
    } catch (error) {
        console.error('数据库连接失败:', error);
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    } finally {
        if (connection) await connection.end();
    }
}

// 可选：创建新文章的 POST 接口
export async function POST(request) {
    let connection;
    try {
        const { title, content } = await request.json();
        
        if (!title || !content) {
            return NextResponse.json(
                { success: false, error: '标题和内容不能为空' },
                { status: 400 }
            );
        }
        
        connection = await mysql.createConnection(dbConfig);
        const [result] = await connection.execute(
            'INSERT INTO posts (title, content) VALUES (?, ?)',
            [title, content]
        );
        
        return NextResponse.json({
            success: true,
            data: { id: result.insertId, title, content },
        });
        
    } catch (error) {
        return NextResponse.json(
            { success: false, error: error.message },
            { status: 500 }
        );
    } finally {
        if (connection) await connection.end();
    }
}