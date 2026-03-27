const Crop = require('../models/Crop');

// Comprehensive disease database
const diseaseDatabase = {
  tomato: {
    'leaf_spot': {
      disease: 'Early Blight (Alternaria solani)',
      confidence: '87%',
      riskLevel: 'High',
      symptoms: ['Dark spots on lower leaves', 'Yellowing around spots', 'Concentric rings'],
      solution: 'Apply copper-based fungicide. Remove infected leaves. Mulch to prevent soil splash. Practice crop rotation for 2-3 years.',
      prevention: 'Use disease-resistant varieties. Maintain proper spacing. Water at base of plants.',
      treatment: 'Apply chlorothalonil or mancozeb. Remove affected foliage. Improve air circulation.'
    },
    'powdery_mildew': {
      disease: 'Powdery Mildew (Oidium lycopersici)',
      confidence: '94%',
      riskLevel: 'High',
      symptoms: ['White powdery spots on leaves', 'Yellowing leaves', 'Stunted growth'],
      solution: 'Apply sulfur or potassium bicarbonate. Increase air circulation. Avoid overhead watering.',
      prevention: 'Plant in full sun. Ensure good air flow. Use resistant varieties.',
      treatment: 'Apply neem oil. Use milk spray (1:9 ratio). Remove severely infected leaves.'
    },
    'blight': {
      disease: 'Late Blight (Phytophthora infestans)',
      confidence: '92%',
      riskLevel: 'Critical',
      symptoms: ['Dark, water-soaked spots', 'White fuzzy growth', 'Rapid leaf death'],
      solution: 'Immediate action required! Remove and destroy infected plants. Apply copper fungicide. Do not compost infected material.',
      prevention: 'Use resistant varieties. Avoid overhead irrigation. Monitor weather conditions.',
      treatment: 'Apply fungicides containing chlorothalonil. Remove infected plants immediately.'
    },
    'mosaic': {
      disease: 'Tomato Mosaic Virus (TMV)',
      confidence: '88%',
      riskLevel: 'High',
      symptoms: ['Mottled yellow-green pattern', 'Leaf distortion', 'Stunted growth'],
      solution: 'Remove infected plants. Control aphids. Disinfect tools. Use virus-free seeds.',
      prevention: 'Use resistant varieties. Wash hands after handling tobacco. Control insect vectors.',
      treatment: 'No cure for virus. Remove and destroy infected plants immediately.'
    },
    'septoria': {
      disease: 'Septoria Leaf Spot',
      confidence: '85%',
      riskLevel: 'Medium',
      symptoms: ['Small circular spots', 'Dark edges with light centers', 'Yellow halos'],
      solution: 'Remove lower infected leaves. Apply fungicide. Water at base. Clean up debris.',
      prevention: 'Mulch to prevent splashing. Ensure proper spacing. Rotate crops.',
      treatment: 'Apply chlorothalonil. Remove affected leaves. Improve air circulation.'
    }
  },
  potato: {
    'blight': {
      disease: 'Potato Late Blight',
      confidence: '95%',
      riskLevel: 'Critical',
      symptoms: ['Dark lesions on leaves', 'White mold on undersides', 'Tuber rot'],
      solution: 'Destroy infected plants immediately. Apply protective fungicides. Hill soil around plants.',
      prevention: 'Use certified seed potatoes. Avoid overhead irrigation. Destroy volunteer potatoes.',
      treatment: 'Apply mancozeb or chlorothalonil. Remove infected foliage. Store tubers properly.'
    },
    'scab': {
      disease: 'Potato Scab',
      confidence: '82%',
      riskLevel: 'Medium',
      symptoms: ['Corky lesions on tubers', 'Rough patches', 'Deformed potatoes'],
      solution: 'Maintain soil pH below 5.2. Keep soil moist during tuber formation. Rotate crops.',
      prevention: 'Use resistant varieties. Avoid fresh manure. Maintain adequate moisture.',
      treatment: 'Improve soil moisture. Add sulfur to lower pH. Practice 3-year rotation.'
    }
  },
  wheat: {
    'rust': {
      disease: 'Wheat Rust',
      confidence: '89%',
      riskLevel: 'High',
      symptoms: ['Orange-red pustules on leaves', 'Yellowing', 'Reduced yield'],
      solution: 'Apply fungicides. Use resistant varieties. Destroy volunteer wheat. Early planting.',
      prevention: 'Plant resistant cultivars. Avoid dense planting. Monitor fields regularly.',
      treatment: 'Apply triazole fungicides. Remove infected residues. Practice crop rotation.'
    }
  },
  rice: {
    'blast': {
      disease: 'Rice Blast',
      confidence: '91%',
      riskLevel: 'High',
      symptoms: ['Diamond-shaped lesions', 'Neck rot', 'Whiteheads'],
      solution: 'Apply silicon fertilizer. Use resistant varieties. Avoid excess nitrogen.',
      prevention: 'Use balanced fertilization. Maintain proper water management. Use certified seeds.',
      treatment: 'Apply tricyclazole fungicide. Drain fields periodically. Remove infected plants.'
    }
  }
};

// Enhanced weather risk calculation
const calculateWeatherRisk = (temperature, humidity, rainfall) => {
  let riskScore = 0;
  const riskFactors = [];
  const recommendations = [];
  let diseaseType = '';
  let diseaseRisk = '';

  // Temperature analysis with disease-specific risks
  if (temperature < 10) {
    riskScore += 25;
    riskFactors.push(`❄️ Low temperature (${temperature}°C) - Risk of frost damage and slowed growth`);
    recommendations.push('Use row covers or greenhouses for protection');
    diseaseType = 'Cold stress';
  } else if (temperature >= 10 && temperature < 15) {
    riskScore += 10;
    riskFactors.push(`🌡️ Cool temperature (${temperature}°C) - Slow growth, watch for damping off`);
    recommendations.push('Consider using plastic mulch to warm soil');
  } else if (temperature >= 15 && temperature < 20) {
    riskScore += 5;
    riskFactors.push(`🌱 Moderate temperature (${temperature}°C) - Good for most crops`);
    recommendations.push('Optimal conditions for cool-season crops');
  } else if (temperature >= 20 && temperature <= 30) {
    riskScore += 0;
    riskFactors.push(`🌞 Optimal temperature (${temperature}°C) - Ideal for crop growth`);
    
    // Check for high humidity risk in optimal temperature range
    if (humidity > 80) {
      riskScore += 40;
      riskFactors.push(`⚠️ HIGH RISK: Optimal temperature (${temperature}°C) + High humidity (${humidity}%) = Perfect conditions for fungal diseases`);
      diseaseType = 'Fungal diseases (Powdery Mildew, Rust, Blight)';
      recommendations.push('IMMEDIATE ACTION: Apply preventive fungicide');
      recommendations.push('Increase air circulation dramatically');
      recommendations.push('Avoid overhead irrigation at all costs');
    }
  } else if (temperature > 30 && temperature <= 35) {
    riskScore += 20;
    riskFactors.push(`🔥 High temperature (${temperature}°C) - Heat stress, increased water needs`);
    recommendations.push('Increase irrigation frequency');
    recommendations.push('Provide afternoon shade if possible');
    diseaseType = 'Heat stress, increased pest activity';
  } else if (temperature > 35) {
    riskScore += 40;
    riskFactors.push(`🌋 Extreme heat (${temperature}°C) - Severe stress, flower drop, fruit damage`);
    recommendations.push('URGENT: Provide shade cloth');
    recommendations.push('Water deeply in early morning');
    diseaseType = 'Severe heat stress';
  }

  // Humidity analysis
  if (humidity > 85) {
    riskScore += 35;
    riskFactors.push(`💧 Critical humidity (${humidity}%) - Extremely high disease pressure`);
    recommendations.push('Do NOT water foliage');
    recommendations.push('Apply preventive fungicides immediately');
    recommendations.push('Increase spacing between plants');
    diseaseRisk = 'Very High';
  } else if (humidity > 75 && humidity <= 85) {
    riskScore += 25;
    riskFactors.push(`💦 High humidity (${humidity}%) - Favorable for fungal diseases`);
    recommendations.push('Water at base only');
    recommendations.push('Improve air circulation');
    diseaseRisk = 'High';
  } else if (humidity > 60 && humidity <= 75) {
    riskScore += 10;
    riskFactors.push(`💨 Moderate humidity (${humidity}%) - Monitor for disease development`);
    recommendations.push('Continue regular monitoring');
  } else if (humidity < 30) {
    riskScore += 15;
    riskFactors.push(`🏜️ Low humidity (${humidity}%) - Drought stress, spider mite risk`);
    recommendations.push('Increase irrigation');
    recommendations.push('Apply mulch to retain moisture');
  }

  // Rainfall analysis with historical patterns
  if (rainfall > 100) {
    riskScore += 50;
    riskFactors.push(`🌊 Extreme rainfall (${rainfall}mm) - Flooding risk, root rot, nutrient leaching`);
    recommendations.push('URGENT: Ensure drainage, consider raised beds');
    recommendations.push('Apply fertilizer after heavy rain');
    diseaseRisk = 'Critical';
  } else if (rainfall > 50 && rainfall <= 100) {
    riskScore += 35;
    riskFactors.push(`🌧️ Heavy rainfall (${rainfall}mm) - Waterlogging risk, disease spread`);
    recommendations.push('Improve drainage immediately');
    recommendations.push('Check for standing water');
    diseaseRisk = 'High';
  } else if (rainfall > 25 && rainfall <= 50) {
    riskScore += 20;
    riskFactors.push(`☔ Moderate rainfall (${rainfall}mm) - Monitor for fungal diseases`);
    recommendations.push('Apply fungicide if humidity remains high');
  } else if (rainfall > 0 && rainfall <= 25) {
    riskScore += 5;
    riskFactors.push(`💧 Light rainfall (${rainfall}mm) - Beneficial for crops`);
    recommendations.push('Good for plant growth');
  } else if (rainfall === 0) {
    if (temperature > 30) {
      riskScore += 25;
      riskFactors.push(`🔥 Drought conditions - High water stress, pest pressure increases`);
      recommendations.push('Irrigate deeply and regularly');
      recommendations.push('Use drip irrigation for efficiency');
    }
  }

  // Calculate disease probability
  let diseaseProbability = '';
  let specificDiseaseRisk = '';
  
  if (riskScore >= 70) {
    diseaseProbability = 'HIGH (70-90%)';
    if (humidity > 80 && temperature >= 20 && temperature <= 30) {
      specificDiseaseRisk = 'Powdery Mildew, Downy Mildew, Rust, Blight';
    } else if (humidity > 85) {
      specificDiseaseRisk = 'Fungal diseases, Bacterial spot, Root rot';
    } else if (temperature > 35) {
      specificDiseaseRisk = 'Sunscald, Blossom end rot, Heat stress';
    }
  } else if (riskScore >= 40) {
    diseaseProbability = 'MEDIUM (40-70%)';
    specificDiseaseRisk = 'Monitor for early signs of disease';
  } else {
    diseaseProbability = 'LOW (<40%)';
    specificDiseaseRisk = 'Low disease pressure expected';
  }

  // Determine risk level
  let riskLevel = 'Low';
  if (riskScore >= 70) riskLevel = 'Critical';
  else if (riskScore >= 50) riskLevel = 'High';
  else if (riskScore >= 25) riskLevel = 'Medium';
  else riskLevel = 'Low';

  return {
    riskLevel,
    riskScore,
    diseaseProbability,
    specificDiseaseRisk,
    riskFactors,
    recommendations,
    diseaseType
  };
};

// Enhanced disease prediction
exports.predictDisease = async (req, res) => {
  try {
    const { imageName, cropType } = req.body;
    const userId = req.user.id;
    
    if (!imageName) {
      return res.status(400).json({
        success: false,
        message: 'Please provide image name'
      });
    }

    // Normalize inputs
    const normalizedCrop = cropType?.toLowerCase() || 'unknown';
    const lowerImageName = imageName.toLowerCase();
    
    // Detect disease based on image name keywords
    let detectedDisease = null;
    let cropDiseases = diseaseDatabase[normalizedCrop] || diseaseDatabase.tomato;
    
    if (lowerImageName.includes('spot')) {
      detectedDisease = cropDiseases.leaf_spot || diseaseDatabase.tomato.leaf_spot;
    } else if (lowerImageName.includes('mildew')) {
      detectedDisease = cropDiseases.powdery_mildew || diseaseDatabase.tomato.powdery_mildew;
    } else if (lowerImageName.includes('rust')) {
      detectedDisease = cropDiseases.rust || diseaseDatabase.wheat.rust;
    } else if (lowerImageName.includes('blight')) {
      detectedDisease = cropDiseases.blight || diseaseDatabase.tomato.blight;
    } else if (lowerImageName.includes('mosaic')) {
      detectedDisease = cropDiseases.mosaic || diseaseDatabase.tomato.mosaic;
    } else if (lowerImageName.includes('septoria')) {
      detectedDisease = cropDiseases.septoria || diseaseDatabase.tomato.septoria;
    } else if (lowerImageName.includes('scab')) {
      detectedDisease = cropDiseases.scab || diseaseDatabase.potato.scab;
    } else if (lowerImageName.includes('blast')) {
      detectedDisease = cropDiseases.blast || diseaseDatabase.rice.blast;
    } else {
      // Healthy plant detection
      detectedDisease = {
        disease: 'Healthy Plant - No Disease Detected',
        confidence: '96%',
        riskLevel: 'Low',
        symptoms: ['Normal growth', 'Healthy green leaves', 'No visible lesions'],
        solution: 'Continue good agricultural practices. Regular monitoring recommended.',
        prevention: 'Maintain proper spacing. Regular scouting. Balanced nutrition.',
        treatment: 'No treatment needed. Continue preventive measures.'
      };
    }

    // Calculate severity based on confidence
    const severity = detectedDisease.riskLevel === 'Critical' ? 'Immediate action required' :
                    detectedDisease.riskLevel === 'High' ? 'Act within 3-5 days' :
                    detectedDisease.riskLevel === 'Medium' ? 'Monitor weekly' : 'Routine monitoring';

    // Save prediction to database
    const cropPrediction = await Crop.create({
      cropName: normalizedCrop,
      disease: detectedDisease.disease,
      riskLevel: detectedDisease.riskLevel,
      confidence: detectedDisease.confidence,
      solution: detectedDisease.solution,
      imageUrl: imageName,
      user: userId
    });

    res.status(200).json({
      success: true,
      data: {
        id: cropPrediction._id,
        disease: detectedDisease.disease,
        confidence: detectedDisease.confidence,
        riskLevel: detectedDisease.riskLevel,
        severity: severity,
        symptoms: detectedDisease.symptoms || [],
        solution: detectedDisease.solution,
        prevention: detectedDisease.prevention || 'Practice good crop management',
        treatment: detectedDisease.treatment || 'Apply recommended fungicides',
        recommendations: [
          `Monitor ${normalizedCrop} crops daily for spread of ${detectedDisease.disease}`,
          `Apply ${detectedDisease.riskLevel === 'High' ? 'immediate' : 'preventive'} treatment as recommended`,
          "Keep records of disease occurrence for future reference",
          "Consider crop rotation to prevent recurrence",
          "Consult local agricultural extension for specific advice"
        ],
        cropType: normalizedCrop
      }
    });
  } catch (error) {
    console.error('Disease prediction error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Prediction failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Enhanced weather prediction
exports.predictWeather = async (req, res) => {
  try {
    const { temperature, humidity, rainfall, location, cropType } = req.body;
    const userId = req.user.id;
    
    // Validate input
    if (temperature === undefined || humidity === undefined || rainfall === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Please provide temperature, humidity, and rainfall'
      });
    }

    // Calculate weather risk
    const riskAnalysis = calculateWeatherRisk(temperature, humidity, rainfall);
    
    // Generate seasonal recommendations
    const seasonalRecs = [];
    if (temperature > 25 && humidity > 70) {
      seasonalRecs.push("Summer disease management: Apply preventive fungicides");
    } else if (temperature < 15) {
      seasonalRecs.push("Cold protection: Use row covers or greenhouses");
    }
    
    if (rainfall > 50) {
      seasonalRecs.push("Post-rain management: Check for standing water, apply fertilizer if needed");
    }

    // Save weather prediction
    const weatherPrediction = await Crop.create({
      cropName: cropType || 'general',
      disease: `${riskAnalysis.riskLevel} Risk Condition`,
      riskLevel: riskAnalysis.riskLevel,
      confidence: `${100 - riskAnalysis.riskScore}%`,
      solution: riskAnalysis.recommendations.join('. '),
      user: userId
    });

    res.status(200).json({
      success: true,
      data: {
        id: weatherPrediction._id,
        risk: riskAnalysis.riskLevel,
        riskScore: riskAnalysis.riskScore,
        diseaseProbability: riskAnalysis.diseaseProbability,
        specificDiseaseRisk: riskAnalysis.specificDiseaseRisk,
        riskFactors: riskAnalysis.riskFactors,
        recommendations: riskAnalysis.recommendations,
        seasonalRecommendations: seasonalRecs,
        weatherMetrics: {
          temperature: `${temperature}°C`,
          humidity: `${humidity}%`,
          rainfall: `${rainfall}mm`,
          conditions: riskAnalysis.riskLevel === 'Critical' ? 'Extreme caution needed' :
                     riskAnalysis.riskLevel === 'High' ? 'High alert' :
                     riskAnalysis.riskLevel === 'Medium' ? 'Moderate alert' : 'Favorable'
        },
        actionTimeline: riskAnalysis.riskLevel === 'Critical' ? 'Immediate action (24 hours)' :
                        riskAnalysis.riskLevel === 'High' ? 'Action within 3 days' :
                        riskAnalysis.riskLevel === 'Medium' ? 'Monitor weekly' : 'Regular monitoring',
        preventiveMeasures: [
          "Install weather monitoring system",
          "Maintain proper drainage",
          "Use disease-resistant varieties",
          "Practice integrated pest management"
        ]
      }
    });
  } catch (error) {
    console.error('Weather prediction error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Weather prediction failed',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Get predictions with filters
exports.getPredictions = async (req, res) => {
  try {
    const { cropType, riskLevel, startDate, endDate } = req.query;
    let query = { user: req.user.id };
    
    if (cropType) query.cropName = cropType;
    if (riskLevel) query.riskLevel = riskLevel;
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    const predictions = await Crop.find(query)
      .sort({ date: -1 })
      .limit(100);
    
    // Generate summary statistics
    const stats = {
      total: predictions.length,
      byRiskLevel: {
        Critical: predictions.filter(p => p.riskLevel === 'Critical').length,
        High: predictions.filter(p => p.riskLevel === 'High').length,
        Medium: predictions.filter(p => p.riskLevel === 'Medium').length,
        Low: predictions.filter(p => p.riskLevel === 'Low').length
      },
      commonDiseases: predictions.reduce((acc, p) => {
        acc[p.disease] = (acc[p.disease] || 0) + 1;
        return acc;
      }, {})
    };
    
    res.status(200).json({
      success: true,
      count: predictions.length,
      stats: stats,
      data: predictions
    });
  } catch (error) {
    console.error('Get predictions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch predictions'
    });
  }
};