import { motion } from 'framer-motion';
import { FiUsers, FiTarget, FiGlobe, FiHeart } from 'react-icons/fi';

export default function AboutPage() {
  const team = [
    { name: 'Alex Johnson', role: 'Founder & CEO', bio: 'Ex-Amazon, 10+ years in e-commerce' },
    { name: 'Sarah Chen', role: 'Lead Developer', bio: 'Full-stack wizard, data science expert' },
    { name: 'Mike Rodriguez', role: 'Product Manager', bio: 'User experience specialist' },
    { name: 'Priya Sharma', role: 'Data Analyst', bio: 'Price prediction algorithms' },
  ];

  return (
    <div className="min-h-screen pt-20 pb-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-5xl font-bold mb-6">
            <span className="gradient-text">About PriceCompare</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            We're on a mission to help shoppers make informed decisions and save money
            by comparing prices across all major online retailers.
          </p>
        </motion.div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-2xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500">
                <FiTarget className="text-2xl text-white" />
              </div>
              <h2 className="text-2xl font-bold">Our Mission</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              To democratize price transparency in e-commerce. We believe every shopper
              deserves access to the best prices without the hassle of checking multiple
              websites manually.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-2xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
                <FiGlobe className="text-2xl text-white" />
              </div>
              <h2 className="text-2xl font-bold">Our Vision</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300">
              To become the most trusted price comparison platform globally,
              helping millions of users save billions annually while promoting
              fair competition among retailers.
            </p>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {[
            { value: '1M+', label: 'Active Users', icon: FiUsers },
            { value: '₹50M+', label: 'Saved Annually', icon: FiHeart },
            { value: '10K+', label: 'Daily Comparisons', icon: FiTarget },
            { value: '50+', label: 'Partner Stores', icon: FiGlobe },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 text-center rounded-xl"
            >
              <stat.icon className="text-3xl mx-auto mb-4 gradient-text" />
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 rounded-xl text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary-500 to-secondary-500" />
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <div className="text-primary-500 font-semibold mb-3">{member.role}</div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Transparency', desc: 'We show all prices without bias or hidden fees.' },
              { title: 'Accuracy', desc: 'Our data is verified and updated in real-time.' },
              { title: 'User First', desc: 'Every feature is built with our users in mind.' },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10"
              >
                <div className="text-2xl font-bold mb-3 gradient-text">{value.title}</div>
                <p className="text-gray-600 dark:text-gray-300">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}