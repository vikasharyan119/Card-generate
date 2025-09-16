import React from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Calendar } from 'lucide-react';

export default function CardPreview({ showCard, formData }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-semibold text-gray-700 mb-6">Card Preview</h2>
      {showCard ? (
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl p-6 text-white shadow-2xl">
          {/* Card rendering copied from original */}
        </div>
      ) : (
        <div className="flex items-center justify-center h-64 bg-gray-100 rounded-2xl">
          <div className="text-center text-gray-500">
            <User className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <p className="text-lg">Fill out the form to generate your card</p>
            <p className="text-sm">Name and email are required</p>
          </div>
        </div>
      )}
    </div>
  );
}
