import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image as ImageIcon, Download, Loader, AlertCircle } from 'lucide-react';
import axios from 'axios';

const Segmentation = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResults(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    multiple: false
  });

  const handleSegmentation = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await axios.post('http://localhost:5001/api/predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred during segmentation');
    } finally {
      setLoading(false);
    }
  };

  const downloadImage = (base64Data, filename) => {
    const link = document.createElement('a');
    link.href = `data:image/png;base64,${base64Data}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Carotid Artery Segmentation
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Upload an ultrasound image to get automated carotid artery segmentation 
            using our advanced Attention U-Net model.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6 flex items-center">
              <Upload className="mr-2 h-6 w-6 text-medical-600" />
              Upload Image
            </h2>

            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-medical-500 bg-medical-50'
                  : 'border-gray-300 hover:border-medical-400'
              }`}
            >
              <input {...getInputProps()} />
              <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              {isDragActive ? (
                <p className="text-medical-600">Drop the image here...</p>
              ) : (
                <div>
                  <p className="text-gray-600 mb-2">
                    Drag & drop an ultrasound image here, or click to select
                  </p>
                  <p className="text-sm text-gray-500">
                    Supports PNG, JPG, JPEG formats
                  </p>
                </div>
              )}
            </div>

            {previewUrl && (
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-3">Preview</h3>
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                />
                <button
                  onClick={handleSegmentation}
                  disabled={loading}
                  className="w-full mt-4 btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {loading ? (
                    <>
                      <Loader className="animate-spin mr-2 h-5 w-5" />
                      Processing...
                    </>
                  ) : (
                    'Generate Segmentation'
                  )}
                </button>
              </div>
            )}

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                <p className="text-red-700">{error}</p>
              </div>
            )}
          </div>

          {/* Results Section */}
          <div className="card">
            <h2 className="text-2xl font-semibold mb-6">Results</h2>

            {!results && !loading && (
              <div className="text-center py-12 text-gray-500">
                <ImageIcon className="mx-auto h-16 w-16 mb-4 text-gray-300" />
                <p>Upload an image and click "Generate Segmentation" to see results</p>
              </div>
            )}

            {loading && (
              <div className="text-center py-12">
                <Loader className="animate-spin mx-auto h-12 w-12 text-medical-600 mb-4" />
                <p className="text-gray-600">Processing your image...</p>
              </div>
            )}

            {results && (
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-medium">Segmentation Mask</h3>
                    <button
                      onClick={() => downloadImage(results.mask, 'segmentation_mask.png')}
                      className="btn-secondary text-sm flex items-center"
                    >
                      <Download className="mr-1 h-4 w-4" />
                      Download
                    </button>
                  </div>
                  <img
                    src={`data:image/png;base64,${results.mask}`}
                    alt="Segmentation Mask"
                    className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-medium">Overlay Visualization</h3>
                    <button
                      onClick={() => downloadImage(results.overlay, 'segmentation_overlay.png')}
                      className="btn-secondary text-sm flex items-center"
                    >
                      <Download className="mr-1 h-4 w-4" />
                      Download
                    </button>
                  </div>
                  <img
                    src={`data:image/png;base64,${results.overlay}`}
                    alt="Overlay"
                    className="w-full h-64 object-contain bg-gray-100 rounded-lg"
                  />
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 font-medium">✓ Segmentation Complete!</p>
                  <p className="text-green-700 text-sm mt-1">
                    The carotid artery has been successfully identified and segmented.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-12 card">
          <h2 className="text-2xl font-semibold mb-4">About the Technology</h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-600">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Attention U-Net Architecture</h3>
              <p className="text-sm">
                Our model uses an advanced Attention U-Net architecture that focuses on 
                relevant anatomical structures while suppressing irrelevant features, 
                leading to more accurate segmentation results.
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">Medical Applications</h3>
              <p className="text-sm">
                Carotid artery segmentation is crucial for assessing cardiovascular health, 
                measuring intima-media thickness, and detecting atherosclerotic plaques 
                in clinical practice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Segmentation;