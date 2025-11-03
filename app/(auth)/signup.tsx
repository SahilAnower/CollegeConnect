import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Pressable,
  StatusBar,
  Dimensions,
  Platform,
  FlatList,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Eye, EyeOff, User2, X, Search, ChevronsUpDown } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

// --- Constants ---
const { height: screenHeight } = Dimensions.get('window');
const MAX_MOBILE_WIDTH = 450;
const collegesInGujarat = [
  'Sarvajanik College of Engineering and Technology (SCET), Surat',
  'Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat',
  'Indian Institute of Technology Gandhinagar (IIT Gandhinagar)',
  'Dhirubhai Ambani Institute of Information and Communication Technology (DA-IICT)',
  'Nirma University, Ahmedabad',
  'Pandit Deendayal Energy University (PDEU), Gandhinagar',
  'Maharaja Sayajirao University of Baroda (MSU), Vadodara',
  'Gujarat Technological University (GTU), Ahmedabad',
  'C. K. Pithawalla College of Engineering and Technology, Surat',
];

// --- Reusable Components ---

// Component for the top purple gradient header
const AuthHeader = ({ step }: { step: number }) => (
  <View style={styles.topSection}>
    <LinearGradient
      colors={['#8A2BE2', '#4B0082']}
      style={StyleSheet.absoluteFill}
    />
    <View style={styles.topContent}>
      <View style={styles.profilePicOuter}>
        <View style={styles.profilePicInner}>
          <User2 color="#8A2BE2" size={40} />
        </View>
      </View>
      <Text style={styles.title}>Join CollegeConnect</Text>
      <Text style={styles.subtitle}>
        {step === 1 ? 'Create your account' : 'Tell us about yourself'}
      </Text>
    </View>
  </View>
);

// Component for the 2-step progress bar
const ProgressBar = ({ step }: { step: number }) => (
  <View style={styles.progressBarContainer}>
    <View style={[styles.progressStep, styles.progressStepActive]} />
    <View
      style={[
        styles.progressStep,
        step === 2 && styles.progressStepActive,
      ]}
    />
  </View>
);

// Component for the password input with show/hide toggle
const PasswordInput = ({
  value,
  onChangeText,
  hasError, // New prop to indicate error
}: {
  value: string;
  onChangeText: (text: string) => void;
  hasError: boolean; // New prop type
}) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    // Apply error style to the container
    <View style={[styles.passwordContainer, hasError && styles.errorInput]}>
      <TextInput
        placeholder="••••••••"
        secureTextEntry={!showPassword}
        value={value}
        onChangeText={onChangeText}
        style={styles.passwordInput}
        autoCapitalize="none"
        placeholderTextColor="#999"
      />
      <Pressable
        onPress={() => setShowPassword(!showPassword)}
        style={styles.eyeIcon}
      >
        {showPassword ? (
          <Eye color="#999" size={20} />
        ) : (
          <EyeOff color="#999" size={20} />
        )}
      </Pressable>
    </View>
  );
};

// --- Main Sign Up Screen ---
export default function SignupScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Controls dropdown visibility
  const [searchQuery, setSearchQuery] = useState(''); // Search state is now separate
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    college: '',
    bio: '',
  });
  const [errors, setErrors] = useState<any>({}); // State to hold validation errors

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: '' }));
    }
  };

  // --- Validation Logic ---
  const validateStep1 = () => {
    let newErrors: any = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      // Simple email validation
      newErrors.email = 'Email is invalid.';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // True if no errors
  };

  const validateStep2 = () => {
    let newErrors: any = {};
    if (!formData.college.trim()) {
      newErrors.college = 'College selection is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // True if no errors
  };
  // --- End Validation Logic ---

  const handleContinue = () => {
    if (validateStep1()) {
      setErrors({}); // Clear errors
      setStep(2); // Proceed to next step
    }
  };

  const handleCreateAccount = () => {
    if (validateStep2()) {
      console.log('Account creation data:', formData);
      // router.push('/(tabs)/home');
    }
  };

  // Filter colleges based on the separate search query
  const filteredColleges = collegesInGujarat.filter((college) =>
    college.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // This function now just updates the form data
  const onCollegeSelect = (college: string) => {
    setFormData((prev) => ({ ...prev, college: college }));
    setSearchQuery(''); // Clear search on select
    setIsDropdownOpen(false); // Close dropdown on select
    // Clear error if it exists
    if (errors.college) {
      setErrors((prev: any) => ({ ...prev, college: '' }));
    }
  };

  return (
    <View style={styles.rootContainer}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.fullScreenContainer}>
        <View style={styles.mobileFrame}>
          <AuthHeader step={step} />

          <View style={styles.bottomSection}>
            <ProgressBar step={step} />

            {step === 1 ? (
              // --- Step 1 Fields ---
              <>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChangeText={(value) => handleChange('fullName', value)}
                  style={[styles.input, errors.fullName && styles.errorInput]}
                  placeholderTextColor="#999"
                />
                {errors.fullName && (
                  <Text style={styles.errorText}>{errors.fullName}</Text>
                )}

                <Text style={styles.label}>Email</Text>
                <TextInput
                  placeholder="your.email@college.edu"
                  value={formData.email}
                  onChangeText={(value) => handleChange('email', value)}
                  style={[styles.input, errors.email && styles.errorInput]}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  placeholderTextColor="#999"
                />
                {errors.email && (
                  <Text style={styles.errorText}>{errors.email}</Text>
                )}

                <Text style={styles.label}>Password</Text>
                <PasswordInput
                  value={formData.password}
                  onChangeText={(value) => handleChange('password', value)}
                  hasError={!!errors.password} // Pass error state
                />
                {errors.password && (
                  <Text style={styles.errorText}>{errors.password}</Text>
                )}

                <TouchableOpacity
                  style={styles.button}
                  onPress={handleContinue} // Updated
                >
                  <Text style={styles.buttonText}>Continue</Text>
                </TouchableOpacity>

                <View style={styles.linkContainer}>
                  <Text style={styles.linkText}>Already have an account? </Text>
                  <Pressable onPress={() => router.push('/(auth)/login')}>
                    <Text style={styles.loginLink}>Login</Text>
                  </Pressable>
                </View>
              </>
            ) : (
              // --- Step 2 Fields ---
              <>
                {/* --- New Combobox --- */}
                <Text style={styles.label}>Select Your College</Text>

                {/* 1. The Trigger Box */}
                <Pressable
                  style={[
                    styles.dropdownTrigger,
                    errors.college && styles.errorInput,
                  ]}
                  onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <Text
                    style={[
                      styles.dropdownText,
                      formData.college
                        ? styles.dropdownTextActive
                        : null,
                    ]}
                    numberOfLines={1}
                  >
                    {formData.college || 'Choose your college'}
                  </Text>
                  <ChevronsUpDown color="#999" size={16} />
                </Pressable>
                {errors.college && (
                  <Text style={styles.errorText}>{errors.college}</Text>
                )}

                {/* 2. The Dropdown Content (conditionally rendered) */}
                {isDropdownOpen && (
                  <View style={styles.dropdownContent}>
                    <View style={styles.searchContainer}>
                      <Search
                        color="#999"
                        size={20}
                        style={styles.searchIcon}
                      />
                      <TextInput
                        placeholder="Search for your college..."
                        value={searchQuery}
                        onChangeText={setSearchQuery} // Only update search query
                        style={styles.searchInput}
                        placeholderTextColor="#999"
                        autoFocus={true}
                      />
                    </View>
                    <FlatList
                      data={filteredColleges}
                      keyExtractor={(item) => item}
                      style={styles.collegeList}
                      renderItem={({ item }) => (
                        <TouchableOpacity
                          style={styles.collegeItem}
                          onPress={() => onCollegeSelect(item)}
                        >
                          <Text style={styles.collegeItemText}>{item}</Text>
                        </TouchableOpacity>
                      )}
                      ListEmptyComponent={
                        <Text style={styles.emptyListText}>
                          {searchQuery
                            ? 'No colleges found.'
                            : 'Start typing to search.'}
                        </Text>
                      }
                      nestedScrollEnabled // Important for scrolling inside ScrollView
                    />
                  </View>
                )}
                {/* --- End of New Combobox --- */}

                <Text style={styles.label}>Bio (Optional)</Text>
                <TextInput
                  placeholder="Tell us about yourself"
                  value={formData.bio}
                  onChangeText={(value) => handleChange('bio', value)}
                  style={styles.bioInput}
                  placeholderTextColor="#999"
                  multiline={true}
                  numberOfLines={4}
                />

                <TouchableOpacity
                  style={styles.button}
                  onPress={handleCreateAccount} // Updated
                >
                  <Text style={styles.buttonText}>Create Account</Text>
                </TouchableOpacity>

                <View style={styles.linkContainer}>
                  <Pressable onPress={() => setStep(1)}>
                    <Text style={styles.loginLink}>Back</Text>
                  </Pressable>
                </View>
              </>
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  // Layout
  rootContainer: {
    flex: 1,
    backgroundColor: '#F0F2F5',
  },
  fullScreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Platform.OS === 'web' ? 20 : 0,
  },
  mobileFrame: {
    width: '100%',
    maxWidth: Platform.OS === 'web' ? MAX_MOBILE_WIDTH : '100%',
    height: '100%',
    maxHeight: Platform.OS === 'web' ? 850 : '100%',
    backgroundColor: 'white',
    ...Platform.select({
      web: {
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 40,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.15,
        shadowRadius: 15,
      },
    }),
  },
  // Header
  topSection: {
    height: screenHeight * 0.4,
    minHeight: 300,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topContent: {
    alignItems: 'center',
    paddingTop: 40,
  },
  profilePicOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4.
  },
  profilePicInner: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    opacity: 0.9,
  },
  // Form Area
  bottomSection: {
    flex: 1,
    backgroundColor: 'white',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 24,
    paddingVertical: 30,
    marginTop: -30,
  },
  progressBarContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 25,
  },
  progressStep: {
    width: 30,
    height: 6,
    backgroundColor: '#E5E7EB',
    borderRadius: 3,
    marginHorizontal: 4,
  },
  progressStepActive: {
    backgroundColor: '#6366F1',
  },
  // Form Elements
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    marginBottom: 20,
  },
  passwordInput: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  eyeIcon: {
    paddingHorizontal: 15,
  },
  bioInput: {
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 15,
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#111',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  linkContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  linkText: {
    color: '#888',
    fontSize: 14,
  },
  loginLink: {
    color: '#4B6EF5',
    fontWeight: 'bold',
    fontSize: 14,
  },
  // --- Validation Styles ---
  errorText: {
    color: '#DC2626', // Red-600
    fontSize: 12,
    marginTop: -10, // Pulls it up
    marginBottom: 10, // Adds space below
  },
  errorInput: {
    borderColor: '#DC2626',
    borderWidth: 1,
  },
  // --- New College Combobox Styles ---
  dropdownTrigger: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15, // This will be pushed down by error text if it appears
  },
  dropdownText: {
    fontSize: 16,
    color: '#999',
    flex: 1,
    marginRight: 10,
  },
  dropdownTextActive: {
    color: '#000',
  },
  dropdownContent: {
    backgroundColor: 'white',
    borderRadius: 10,
    borderColor: '#E5E7EB',
    borderWidth: 1,
    marginTop: -10, // Pulls it up slightly
    marginBottom: 15,
    overflow: 'hidden',
    // Add shadow for web
    ...Platform.select({
      web: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
      },
    }),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#F9FAFB', // Light gray bg for search
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 15,
    fontSize: 16,
    color: '#000',
  },
  collegeList: {
    maxHeight: 150, // Limits the height of the list
  },
  collegeItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  collegeItemText: {
    fontSize: 16,
  },
  emptyListText: {
    textAlign: 'center',
    padding: 20,
    fontSize: 16,
    color: '#999',
  },
  // --- End College Combobox Styles ---
});

