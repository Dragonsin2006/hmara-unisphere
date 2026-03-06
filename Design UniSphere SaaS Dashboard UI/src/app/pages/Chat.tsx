import { useState } from 'react';
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip, Hash, Users as UsersIcon } from 'lucide-react';

export function Chat() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [message, setMessage] = useState('');

  const chats = [
    { id: 1, name: 'CS101 Study Group', type: 'channel', lastMessage: 'Alice: Has anyone started the assignment?', time: '2m ago', unread: 3, online: 8, avatar: '#' },
    { id: 2, name: 'Alice Cooper', type: 'dm', lastMessage: 'Thanks for the help!', time: '15m ago', unread: 0, status: 'online', avatar: 'AC' },
    { id: 3, name: 'CS201 Discussion', type: 'channel', lastMessage: 'Bob: Check out this resource', time: '1h ago', unread: 1, online: 5, avatar: '#' },
    { id: 4, name: 'Project Team', type: 'group', lastMessage: 'Carol: Meeting at 3pm tomorrow', time: '2h ago', unread: 0, members: 4, avatar: 'PT' },
    { id: 5, name: 'Dr. Sarah Johnson', type: 'dm', lastMessage: 'Office hours today at 2pm', time: '1d ago', unread: 0, status: 'away', avatar: 'SJ' },
  ];

  const messages = [
    { id: 1, sender: 'Alice Cooper', avatar: 'AC', content: 'Hey everyone! Has anyone started working on the assignment yet?', time: '10:30 AM', isOwn: false },
    { id: 2, sender: 'You', avatar: 'JD', content: 'Yes, I just started. The requirements look straightforward.', time: '10:32 AM', isOwn: true },
    { id: 3, sender: 'Bob Martin', avatar: 'BM', content: 'I found this helpful resource: https://example.com/guide', time: '10:35 AM', isOwn: false },
    { id: 4, sender: 'Alice Cooper', avatar: 'AC', content: 'Thanks Bob! That looks really useful.', time: '10:36 AM', isOwn: false },
    { id: 5, sender: 'You', avatar: 'JD', content: 'Should we schedule a study session this weekend?', time: '10:38 AM', isOwn: true },
  ];

  const members = [
    { id: 1, name: 'Alice Cooper', avatar: 'AC', status: 'online', role: 'Member' },
    { id: 2, name: 'Bob Martin', avatar: 'BM', status: 'online', role: 'Member' },
    { id: 3, name: 'Carol White', avatar: 'CW', status: 'away', role: 'Member' },
    { id: 4, name: 'David Lee', avatar: 'DL', status: 'online', role: 'Admin' },
    { id: 5, name: 'Emma Wilson', avatar: 'EW', status: 'offline', role: 'Member' },
  ];

  const currentChat = chats.find(c => c.id === selectedChat);

  const handleSend = () => {
    if (!message.trim()) return;
    // In production, this would send the message to the backend
    setMessage('');
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-12rem)]">
      {/* Chat List */}
      <div className="w-80 bg-card rounded-2xl border border-border flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full h-10 pl-10 pr-4 rounded-lg bg-secondary border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setSelectedChat(chat.id)}
              className={`w-full p-4 flex items-center gap-3 hover:bg-secondary transition-colors border-b border-border ${
                selectedChat === chat.id ? 'bg-secondary' : ''
              }`}
            >
              <div className="relative flex-shrink-0">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-medium text-white ${
                  chat.type === 'channel' ? 'bg-primary' : 'bg-gradient-to-br from-primary to-accent'
                }`}>
                  {chat.type === 'channel' ? <Hash className="w-6 h-6" /> : chat.avatar}
                </div>
                {chat.type === 'dm' && chat.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                )}
              </div>
              <div className="flex-1 text-left overflow-hidden">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground truncate">{chat.name}</h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">{chat.time}</span>
                </div>
                <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
              </div>
              {chat.unread > 0 && (
                <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white text-xs flex-shrink-0">
                  {chat.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 bg-card rounded-2xl border border-border flex flex-col">
        {/* Chat Header */}
        <div className="h-16 px-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-white ${
              currentChat?.type === 'channel' ? 'bg-primary' : 'bg-gradient-to-br from-primary to-accent'
            }`}>
              {currentChat?.type === 'channel' ? <Hash className="w-5 h-5" /> : currentChat?.avatar}
            </div>
            <div>
              <h2 className="font-semibold text-foreground">{currentChat?.name}</h2>
              <p className="text-xs text-muted-foreground">
                {currentChat?.type === 'channel' ? `${currentChat.online} members online` : 
                 currentChat?.type === 'dm' ? currentChat.status :
                 `${currentChat?.members} members`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-lg hover:bg-secondary flex items-center justify-center text-foreground transition-colors">
              <Phone className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg hover:bg-secondary flex items-center justify-center text-foreground transition-colors">
              <Video className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 rounded-lg hover:bg-secondary flex items-center justify-center text-foreground transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${msg.isOwn ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-white flex-shrink-0 ${
                msg.isOwn ? 'bg-gradient-to-br from-primary to-accent' : 'bg-gradient-to-br from-purple-500 to-pink-500'
              }`}>
                {msg.avatar}
              </div>
              <div className={`flex-1 max-w-lg ${msg.isOwn ? 'items-end' : 'items-start'} flex flex-col`}>
                <div className="flex items-center gap-2 mb-1">
                  {!msg.isOwn && <span className="text-sm font-medium text-foreground">{msg.sender}</span>}
                  <span className="text-xs text-muted-foreground">{msg.time}</span>
                </div>
                <div className={`rounded-2xl px-4 py-3 ${
                  msg.isOwn
                    ? 'bg-gradient-to-r from-primary to-accent text-white'
                    : 'bg-secondary text-foreground'
                }`}>
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-lg hover:bg-secondary flex items-center justify-center text-foreground transition-colors">
              <Paperclip className="w-5 h-5" />
            </button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="flex-1 h-12 px-4 rounded-lg bg-secondary border-0 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="w-10 h-10 rounded-lg hover:bg-secondary flex items-center justify-center text-foreground transition-colors">
              <Smile className="w-5 h-5" />
            </button>
            <button
              onClick={handleSend}
              className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-accent text-white flex items-center justify-center hover:shadow-lg transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Members Panel */}
      <div className="w-64 bg-card rounded-2xl border border-border p-4">
        <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <UsersIcon className="w-5 h-5" />
          Members
        </h3>
        <div className="space-y-3">
          {members.map((member) => (
            <div key={member.id} className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-medium">
                  {member.avatar}
                </div>
                {member.status === 'online' && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
