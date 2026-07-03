import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

export default function ProfileScreen() {
  const handleLogout = () => {
    Alert.alert(
      'تسجيل الخروج',
      'هل أنت متأكد من رغبتك في تسجيل الخروج؟',
      [
        {
          text: 'إلغاء',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'تسجيل الخروج',
          onPress: () => {
            Alert.alert('تم', 'تم تسجيل الخروج بنجاح');
          },
          style: 'destructive',
        },
      ]
    );
  };

  const handleOptionPress = (option) => {
    Alert.alert('إشعار', `تم الضغط على: ${option}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <Text style={styles.emoji}>👤</Text>
        </View>
        <Text style={styles.name}>اسمك هنا</Text>
        <Text style={styles.phone}>+966 12 345 6789</Text>
        <Text style={styles.status}>🟢 نشط الآن</Text>
      </View>

      {/* Account Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الحساب</Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('تعديل الملف الشخصي')}
        >
          <Text style={styles.optionIcon}>✏️</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>تعديل الملف الشخصي</Text>
            <Text style={styles.optionSubtext}>غيّر صورتك واسمك</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('تغيير رقم الهاتف')}
        >
          <Text style={styles.optionIcon}>📱</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>تغيير رقم الهاتف</Text>
            <Text style={styles.optionSubtext}>حدّث رقم الهاتف</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('تغيير كلمة المرور')}
        >
          <Text style={styles.optionIcon}>🔒</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>تغيير كلمة المرور</Text>
            <Text style={styles.optionSubtext}>غيّر كلمة المرور الخاصة بك</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Privacy & Safety Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الخصوصية والأمان</Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('الخصوصية')}
        >
          <Text style={styles.optionIcon}>🔐</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>إعدادات الخصوصية</Text>
            <Text style={styles.optionSubtext}>تحكم بمن يراك</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('الحظر')}
        >
          <Text style={styles.optionIcon}>🚫</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>قائمة الحظر</Text>
            <Text style={styles.optionSubtext}>أدارة المستخدمين المحظورين</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Settings Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الإعدادات</Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('الإشعارات')}
        >
          <Text style={styles.optionIcon}>🔔</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>الإشعارات</Text>
            <Text style={styles.optionSubtext}>أدارة الإشعارات</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('اللغة')}
        >
          <Text style={styles.optionIcon}>🌐</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>اللغة</Text>
            <Text style={styles.optionSubtext}>العربية</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('المظهر')}
        >
          <Text style={styles.optionIcon}>🎨</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>المظهر</Text>
            <Text style={styles.optionSubtext}>فاتح / داكن</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* About Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>عن التطبيق</Text>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('حول التطبيق')}
        >
          <Text style={styles.optionIcon}>ℹ️</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>حول التطبيق</Text>
            <Text style={styles.optionSubtext}>الإصدار 1.0.0</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('شروط الاستخدام')}
        >
          <Text style={styles.optionIcon}>📋</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>شروط الاستخدام</Text>
            <Text style={styles.optionSubtext}>اقرأ الشروط</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.option}
          onPress={() => handleOptionPress('سياسة الخصوصية')}
        >
          <Text style={styles.optionIcon}>📜</Text>
          <View style={styles.optionContent}>
            <Text style={styles.optionText}>سياسة الخصوصية</Text>
            <Text style={styles.optionSubtext}>اقرأ السياسة</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        style={styles.logoutButton}
        onPress={handleLogout}
      >
        <Text style={styles.logoutText}>تسجيل الخروج</Text>
      </TouchableOpacity>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#25D366',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  emoji: {
    fontSize: 40,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
  },
  phone: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  status: {
    fontSize: 14,
    color: '#25D366',
    marginTop: 8,
    fontWeight: 'bold',
  },
  section: {
    backgroundColor: '#fff',
    marginVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#f5f5f5',
    textAlign: 'right',
  },
  option: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  optionIcon: {
    fontSize: 24,
    marginLeft: 15,
  },
  optionContent: {
    flex: 1,
  },
  optionText: {
    fontSize: 16,
    color: '#000',
    fontWeight: '500',
    textAlign: 'right',
  },
  optionSubtext: {
    fontSize: 13,
    color: '#999',
    marginTop: 3,
    textAlign: 'right',
  },
  logoutButton: {
    backgroundColor: '#ff6b6b',
    marginHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginVertical: 20,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  bottomSpace: {
    height: 20,
  },
});