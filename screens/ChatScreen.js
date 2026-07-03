import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
} from 'react-native';

export default function ChatScreen() {
  const [chats, setChats] = useState([
    {
      id: 1,
      name: 'أحمد محمد',
      lastMessage: 'السلام عليكم ورحمة الله',
      time: '10:30',
      unread: 2,
    },
    {
      id: 2,
      name: 'فاطمة علي',
      lastMessage: 'كيف حالك؟ 😊',
      time: '09:15',
      unread: 0,
    },
    {
      id: 3,
      name: 'محمد سالم',
      lastMessage: 'تمام الحمد لله 👍',
      time: '08:00',
      unread: 0,
    },
    {
      id: 4,
      name: 'سارة خالد',
      lastMessage: 'شكراً على المساعدة',
      time: 'أمس',
      unread: 1,
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'أحمد محمد',
      text: 'السلام عليكم ورحمة الله',
      time: '10:30',
      isSent: false,
    },
    {
      id: 2,
      sender: 'أنت',
      text: 'عليكم السلام ورحمة الله وبركاته',
      time: '10:31',
      isSent: true,
    },
    {
      id: 3,
      sender: 'أحمد محمد',
      text: 'كيف حالك؟',
      time: '10:32',
      isSent: false,
    },
    {
      id: 4,
      sender: 'أنت',
      text: 'تمام الحمد لله ❤️',
      time: '10:33',
      isSent: true,
    },
  ]);

  const [newMessage, setNewMessage] = useState('');
  const [selectedChat, setSelectedChat] = useState(null);

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const message = {
      id: messages.length + 1,
      sender: 'أنت',
      text: newMessage,
      time: new Date().toLocaleTimeString('ar-SA', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isSent: true,
    };

    setMessages([...messages, message]);
    setNewMessage('');
  };

  const renderChatItem = ({ item }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => setSelectedChat(item)}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarEmoji}>👤</Text>
      </View>
      <View style={styles.chatInfo}>
        <Text style={styles.chatName}>{item.name}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>
          {item.lastMessage}
        </Text>
      </View>
      <View style={styles.chatMeta}>
        <Text style={styles.time}>{item.time}</Text>
        {item.unread > 0 && (
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>{item.unread}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderMessageItem = ({ item }) => (
    <View
      style={[
        styles.messageContainer,
        item.isSent ? styles.sentMessage : styles.receivedMessage,
      ]}
    >
      <Text
        style={[
          styles.messageText,
          item.isSent ? styles.sentText : styles.receivedText,
        ]}
      >
        {item.text}
      </Text>
      <Text style={styles.messageTime}>{item.time}</Text>
    </View>
  );

  if (selectedChat) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButtonContainer}
            onPress={() => setSelectedChat(null)}
          >
            <Text style={styles.backButton}>← رجوع</Text>
          </TouchableOpacity>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>{selectedChat.name}</Text>
            <Text style={styles.headerStatus}>نشط الآن</Text>
          </View>
        </View>

        <FlatList
          data={messages}
          renderItem={renderMessageItem}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.messagesList}
          inverted={false}
        />

        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={styles.sendButton}
            onPress={handleSendMessage}
          >
            <Text style={styles.sendButtonIcon}>📤</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.input}
            placeholder="اكتب رسالة..."
            value={newMessage}
            onChangeText={setNewMessage}
            placeholderTextColor="#bbb"
            textAlign="right"
            multiline
          />
          <TouchableOpacity style={styles.attachButton}>
            <Text style={styles.attachButtonIcon}>📎</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>الرسائل</Text>
      <FlatList
        data={chats}
        renderItem={renderChatItem}
        keyExtractor={(item) => item.id.toString()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 15,
    color: '#000',
    textAlign: 'right',
  },
  chatItem: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    backgroundColor: '#25D366',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  chatInfo: {
    flex: 1,
    marginRight: 10,
  },
  chatName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  lastMessage: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  chatMeta: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 12,
    color: '#999',
    marginBottom: 4,
  },
  unreadBadge: {
    backgroundColor: '#25D366',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    backgroundColor: '#fff',
  },
  backButtonContainer: {
    marginRight: 15,
  },
  backButton: {
    fontSize: 18,
    color: '#25D366',
    fontWeight: 'bold',
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  headerStatus: {
    fontSize: 12,
    color: '#999',
    marginTop: 2,
  },
  messagesList: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  messageContainer: {
    marginBottom: 8,
    maxWidth: '80%',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sentMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#25D366',
  },
  receivedMessage: {
    alignSelf: 'flex-start',
    backgroundColor: '#f0f0f0',
  },
  messageText: {
    fontSize: 14,
    lineHeight: 18,
  },
  sentText: {
    color: '#fff',
  },
  receivedText: {
    color: '#000',
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
    opacity: 0.6,
  },
  inputContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 8,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    maxHeight: 100,
    textAlign: 'right',
  },
  sendButton: {
    backgroundColor: '#25D366',
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonIcon: {
    fontSize: 18,
  },
  attachButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachButtonIcon: {
    fontSize: 18,
  },
});