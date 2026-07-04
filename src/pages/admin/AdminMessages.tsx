import { useState } from 'react';
import { FiSearch, FiMail, FiCheck } from 'react-icons/fi';
import { useData } from '../../context/DataContext';

export default function AdminMessages() {
  const { messages, setMessages } = useData();
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');
  const [search, setSearch] = useState('');

  const toggleRead = (id: string) => {
    setMessages(messages.map((m) => (m.id === id ? { ...m, read: !m.read } : m)));
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this message?')) setMessages(messages.filter((m) => m.id !== id));
  };

  const unread = messages.filter((m) => !m.read);

  const filtered = messages
    .filter((m) => {
      if (filter === 'unread') return !m.read;
      if (filter === 'read') return m.read;
      return true;
    })
    .filter((m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase()) ||
      m.message.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
        <p className="text-gray-500">Contact form submissions ({unread.length} unread)</p>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' ? 'bg-royal-blue text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            All ({messages.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'unread' ? 'bg-royal-blue text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiMail size={14} /> Unread ({unread.length})
          </button>
          <button
            onClick={() => setFilter('read')}
            className={`flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'read' ? 'bg-royal-blue text-white' : 'bg-white text-gray-600 hover:bg-gray-100'
            }`}
          >
            <FiCheck size={14} /> Read ({messages.length - unread.length})
          </button>
        </div>
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search messages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-lg w-56"
          />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((msg) => (
          <div
            key={msg.id}
            className={`bg-white rounded-xl shadow-sm p-5 ${!msg.read ? 'border-l-4 border-royal-blue' : ''}`}
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="font-bold text-gray-800">{msg.name}</h4>
                  {!msg.read && <span className="px-2 py-0.5 bg-royal-blue/10 text-royal-blue rounded-full text-xs">New</span>}
                </div>
                <p className="text-sm text-gray-500">{msg.email}</p>
                <p className="text-sm font-medium text-gray-700 mt-2">{msg.subject}</p>
                <p className="text-sm text-gray-600 mt-1">{msg.message}</p>
                <p className="text-xs text-gray-400 mt-2">{msg.createdAt}</p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => toggleRead(msg.id)}
                  className="px-3 py-1.5 text-sm border rounded-lg hover:bg-gray-50"
                >
                  {msg.read ? 'Mark Unread' : 'Mark Read'}
                </button>
                <a
                  href={`mailto:${msg.email}?subject=Re: ${msg.subject}`}
                  className="px-3 py-1.5 text-sm text-royal-blue border border-royal-blue/20 rounded-lg hover:bg-royal-blue/5"
                >
                  Reply
                </a>
                <button
                  onClick={() => handleDelete(msg.id)}
                  className="px-3 py-1.5 text-sm text-red-500 border border-red-200 rounded-lg hover:bg-red-50"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm p-8 text-center text-gray-400">
            {messages.length === 0 ? 'No messages yet' : 'No messages match your filter'}
          </div>
        )}
      </div>
    </div>
  );
}
