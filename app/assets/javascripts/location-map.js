 // This code is throw away prototype stuff btw a lot of caveats. Keys in use are free OS open data keys that can be generated from OS datahub.
 let token, map, map1, autoCompleteValue, autoCompleteValue1
 const locationSearchButton = document.getElementById('search-location')
 const locationTextBox = document.getElementById('location')
 const currentLocationButton = document.getElementById('current-location')
 const mapElement = document.getElementById('map')
 const continueButton = document.getElementById('continue')
 const pointElement = document.getElementById('point')
 const tapToMarkInfo = document.getElementById('tap-to-mark-info')

 ///// Events
 locationSearchButton.addEventListener('click', async (e) => {
   e.preventDefault()
   if (autoCompleteValue) {
    panToOSValue(autoCompleteValue)
   } else {
    await searchLocation()
   }   
 })

 currentLocationButton.addEventListener('click', async (e) => {
   e.preventDefault()
   if ('geolocation' in navigator) {
     const location = await getLocation()
     panToPoint(transformPoint(location), 1000)
     dropPin(transformPoint(location))
   } else {
     console.log('Geolocation not found in browser')
   }
 })

 const searchLocation = async () => {
   const locationString = document.getElementById('location').value
   const response = await fetch(`https://api.os.uk/search/names/v1/find?query=${locationString}&key=rAupKgO6Zh51feoEpNMhxTaR6wYAOAb7&maxresults=20&fq=LOCAL_TYPE:Postcode LOCAL_TYPE:City LOCAL_TYPE:Town LOCAL_TYPE:Village LOCAL_TYPE:Other_Settlement LOCAL_TYPE:Hamlet LOCAL_TYPE:Suburban_Area`)
   const data = await response.json()
   if (!data.results || data.results.length === 0) {
     throw new Error('No location results found')
   }
   const value = data.results.find(item => item.GAZETTEER_ENTRY.COUNTRY === 'England')
   if (value?.GAZETTEER_ENTRY) {
    if(value.GAZETTEER_ENTRY.MBR_XMIN) {
      panToBbox([value.GAZETTEER_ENTRY.MBR_XMIN, value.GAZETTEER_ENTRY.MBR_YMIN, value.GAZETTEER_ENTRY.MBR_XMAX, value.GAZETTEER_ENTRY.MBR_YMAX])
    } else {
      panToPoint([value.GAZETTEER_ENTRY.GEOMETRY_X, value.GAZETTEER_ENTRY.GEOMETRY_Y])
    }
  } else {
    throw new Error('No Location results found')
  }
 }

  const searchLocationMobile = async () => {
   const locationString = document.getElementById('location-mobile').value
   const response = await fetch(`https://api.os.uk/search/names/v1/find?query=${locationString}&key=rAupKgO6Zh51feoEpNMhxTaR6wYAOAb7&maxresults=20&fq=LOCAL_TYPE:Postcode LOCAL_TYPE:City LOCAL_TYPE:Town LOCAL_TYPE:Village LOCAL_TYPE:Other_Settlement LOCAL_TYPE:Hamlet LOCAL_TYPE:Suburban_Area`)
   const data = await response.json()
   if (!data.results || data.results.length === 0) {
     throw new Error('No location results found')
   }
   const value = data.results.find(item => item.GAZETTEER_ENTRY.COUNTRY === 'England')
   if (value?.GAZETTEER_ENTRY) {
    if(value.GAZETTEER_ENTRY.MBR_XMIN) {
      panToBboxMobile([value.GAZETTEER_ENTRY.MBR_XMIN, value.GAZETTEER_ENTRY.MBR_YMIN, value.GAZETTEER_ENTRY.MBR_XMAX, value.GAZETTEER_ENTRY.MBR_YMAX])
    } else {
      panToPointMobile([value.GAZETTEER_ENTRY.GEOMETRY_X, value.GAZETTEER_ENTRY.GEOMETRY_Y])
    }
  } else {
    throw new Error('No Location results found')
  }
 }

 const getLocation = async () => {
   const location =  await new Promise((resolve, reject) => {
     navigator.geolocation.getCurrentPosition(resolve, reject)
   })
   return [
     location.coords.longitude,
     location.coords.latitude
   ]
 }

 // Map drawing interaction
//  const vectorSource = new ol.source.Vector({ wrapX: false })
//  const vectorLayer = new ol.layer.Vector({
//    source: vectorSource,
//    style: new ol.style.Style({
//      image: new ol.style.Icon({
//        anchor: [0.5, 53],
//        anchorXUnits: 'fraction',
//        anchorYUnits: 'pixels',
//        src: '/public/images/marker-black.png'
//      })
//    })
//  })

  // Map drawing interaction - New Pin
  const vectorSource = new ol.source.Vector({ wrapX: false })
  const vectorLayer = new ol.layer.Vector({
    source: vectorSource,
    style: new ol.style.Style({
      image: new ol.style.Icon({
        anchor: [0.5, 66],
        anchorXUnits: 'fraction',
        anchorYUnits: 'pixels',
        src: '/public/images/marker-pin.svg'
      })
    })
  })

 const initialise27700Projection = () => {
   proj4.defs('EPSG:27700', '+proj=tmerc +lat_0=49 +lon_0=-2 +k=0.9996012717 ' +
     '+x_0=400000 +y_0=-100000 +ellps=airy ' +
     '+towgs84=446.448,-125.157,542.06,0.15,0.247,0.842,-20.489 ' +
     '+units=m +no_defs')
   ol.proj.proj4.register(proj4)
   ol.proj.get('EPSG:27700').setExtent([0, 0, 700000, 600000])
 }

 const getOptionsFromCapabilities = async () => {
   const url = 'https://api.os.uk/maps/raster/v1/wmts?request=GetCapabilities&service=WMTS&key=rAupKgO6Zh51feoEpNMhxTaR6wYAOAb7'
   const parser = new ol.format.WMTSCapabilities()
   const response = await fetch(url)
   const text = await response.text()
   const parseCapabilities = parser.read(text)
   // Delete premium OS data layers
   delete parseCapabilities.Contents.TileMatrixSet[0].TileMatrix[13]
   delete parseCapabilities.Contents.TileMatrixSet[0].TileMatrix[12]
   delete parseCapabilities.Contents.TileMatrixSet[0].TileMatrix[11]
   delete parseCapabilities.Contents.TileMatrixSet[0].TileMatrix[10]
   return ol.source.WMTS.optionsFromCapabilities(parseCapabilities, {
     layer: 'Road_27700'
   })
 }

 const tileLoad = (tile, src) => {
   (
     async () => {
       await tileLoadAsync(tile, src)
     }
   )()
 }

 const tileLoadAsync = async (tile, src) => {
   const response = await fetch(src)
   if (response.ok) {
     const base64TileSource = await getBase64TileSource(await response.blob())
     tile.getImage().src = base64TileSource
   }
 }

 const getBase64TileSource = async blob => {
   return new Promise((resolve, reject) => {
     try {
       const reader = new FileReader()
       reader.onloadend = () => {
         resolve(reader.result)
       }
       reader.readAsDataURL(blob)
     } catch (err) {
       reject(err)
     }
   })
 }

 const panToPoint = (point, extentBuffer = 250) => {
   map.getView().fit([point[0] - extentBuffer, point[1] - extentBuffer, point[0] + extentBuffer, point[1] + extentBuffer])
 }

 const panToBbox = (bbox) => {
  map.getView().fit(bbox)
 }

 const panToPointMobile = (point, extentBuffer = 250) => {
   map1.getView().fit([point[0] - extentBuffer, point[1] - extentBuffer, point[0] + extentBuffer, point[1] + extentBuffer])
 }

 const panToBboxMobile = (bbox) => {
  map1.getView().fit(bbox)
 }

 const transformPoint = (point) => {
   return ol.proj.fromLonLat(point, 'EPSG:27700')
 }

 // init the map
 const initialiseMap = () => {
   (
     async () => {
       initialise27700Projection()
       const capabilityOptions = await getOptionsFromCapabilities()
       const osSource = new ol.source.WMTS({
         attributions: '&copy; <a href="http://www.ordnancesurvey.co.uk/">Ordnance Survey</a>',
         tileLoadFunction: tileLoad,
         ...capabilityOptions
       })
       const oSLayer = new ol.layer.Tile({
         source: osSource
       })

       map = new ol.Map({
         target: 'map',
         interactions: ol.interaction.defaults.defaults({
          altShiftDragRotate: false,
          pinchRotate: false
        }),
         controls: ol.control.defaults.defaults().extend([
          new ol.control.ScaleLine({
            units: 'metric',
            minWidth: 100
          })
         ]),
         layers: [
           oSLayer,
           vectorLayer
         ],
         view: new ol.View({
           projection: 'EPSG:27700',
           center: [360589, 175650],
           extent: [0, 0, 700000, 1300000],
           zoom: 1,
           maxZoom: 13,
           showFullExtent: false
         })
       })

       map.on('click', (e) => {
        dropPin(e.coordinate)
       })

       map1 = new ol.Map({
         target: 'map1',
         interactions: ol.interaction.defaults.defaults({
          altShiftDragRotate: false,
          pinchRotate: false
        }),
         controls: ol.control.defaults.defaults().extend([
          new ol.control.ScaleLine({
            units: 'metric',
            minWidth: 100
          })
         ]),
         layers: [
           oSLayer,
           vectorLayer
         ],
         view: new ol.View({
           projection: 'EPSG:27700',
           center: [360589, 175650],
           extent: [0, 0, 700000, 1300000],
           zoom: 1,
           maxZoom: 13,
           showFullExtent: false
         })
       })

       map1.on('click', (e) => {
        dropPin(e.coordinate)
       })
     }
   )()
 }

 const dropPin = (coordinate) => {
    vectorSource.clear()
    const point = new ol.geom.Point(coordinate)
    const marker = new ol.Feature({
      type: 'marker',
      geometry: point
    })
    vectorSource.addFeature(marker)
    pointElement.value = JSON.stringify(coordinate)
    continueButton.removeAttribute('disabled')
    continueButton.classList.remove('govuk-button--disabled')
    continueButton.setAttribute('aria-disabled', 'false')
    continueButton.classList.add('show-button')
    tapToMarkInfo.classList.add('hide-button')
 }

 const getLocationName = (value) => {
  let location = ''
  if (value && value.GAZETTEER_ENTRY.NAME1) {
    location = value.GAZETTEER_ENTRY.NAME1
    if(value.GAZETTEER_ENTRY.COUNTY_UNITARY) {
      location += ` | ${value.GAZETTEER_ENTRY.COUNTY_UNITARY}`
    } else if (value.GAZETTEER_ENTRY.REGION) {
      location += ` | ${value.GAZETTEER_ENTRY.REGION}`
    }
  }
  return location
}

const panToOSValue = (value) => {
  if (value) {
    if (value?.GAZETTEER_ENTRY) {
      if(value.GAZETTEER_ENTRY.MBR_XMIN) {
        panToBbox([value.GAZETTEER_ENTRY.MBR_XMIN, value.GAZETTEER_ENTRY.MBR_YMIN, value.GAZETTEER_ENTRY.MBR_XMAX, value.GAZETTEER_ENTRY.MBR_YMAX])
      } else {
         panToPoint([value.GAZETTEER_ENTRY.GEOMETRY_X, value.GAZETTEER_ENTRY.GEOMETRY_Y])
      }
    }
  }
}

const panToOSValueMobile = (value) => {
  if (value) {
    if (value?.GAZETTEER_ENTRY) {
      if(value.GAZETTEER_ENTRY.MBR_XMIN) {
        panToBboxMobile([value.GAZETTEER_ENTRY.MBR_XMIN, value.GAZETTEER_ENTRY.MBR_YMIN, value.GAZETTEER_ENTRY.MBR_XMAX, value.GAZETTEER_ENTRY.MBR_YMAX])
      } else {
         panToPointMobile([value.GAZETTEER_ENTRY.GEOMETRY_X, value.GAZETTEER_ENTRY.GEOMETRY_Y])
      }
    }
  }
}

 const initialiseAutoComplete = () => {
  accessibleAutocomplete({
    element: document.querySelector('#location-container'),
    id: 'location',
    minLength: 3,
    autoselect: false,
    showNoOptionsFound: true,
    templates: {
      suggestion: getLocationName,
      inputValue: (value) => {
        return value?.GAZETTEER_ENTRY.NAME1
      }
    },
    source: async (query, populateResults) => {
      autoCompleteValue = undefined
      console.log(`Search query: ${query}`)
      // get results for query
      console.log('SEARCHING')
      const response = await fetch(`https://api.os.uk/search/names/v1/find?query=${query}&key=rAupKgO6Zh51feoEpNMhxTaR6wYAOAb7&maxResults=100&fq=LOCAL_TYPE:Postcode LOCAL_TYPE:City LOCAL_TYPE:Town LOCAL_TYPE:Village LOCAL_TYPE:Other_Settlement LOCAL_TYPE:Hamlet LOCAL_TYPE:Suburban_Area`)
      // Filter results to exact string matches
      const data = await response.json()
      if (!data.results || data.results.length === 0) {
        throw new Error('No location results found')
      }

      // Strip out any non England results
      const englandmatches = data.results.filter(item => {
        return (item.GAZETTEER_ENTRY.COUNTRY === 'England' && item.GAZETTEER_ENTRY.NAME1.toLowerCase().replaceAll(' ', '').includes(query.toLowerCase().replaceAll(' ', '')))
      })


      // Group into starts with search term (0), contains search term (1), and no match for search term (2), also non England result (3)
      // data.results.forEach(item => {
      //   const resultName = item.GAZETTEER_ENTRY.NAME1.toLowerCase().replaceAll(' ', '')
      //   const value = query.toLowerCase().replaceAll(' ', '')
      //   if (item.GAZETTEER_ENTRY.COUNTRY && item.GAZETTEER_ENTRY.COUNTRY !== 'England') {
      //     item.GAZETTEER_ENTRY.order = 3
      //   } else if (resultName.startsWith(value)) {
      //     item.GAZETTEER_ENTRY.order = 0
      //   } else if (resultName.includes(value)) {
      //     item.GAZETTEER_ENTRY.order = 1
      //   } else {
      //     item.GAZETTEER_ENTRY.order = 2
      //   }
      // })

      // const directMatches = data.results.filter(item => item.GAZETTEER_ENTRY.order === 0)
      // const fuzzyMatches = data.results.filter(item => item.GAZETTEER_ENTRY.order === 1)
      // const noMatches = data.results.filter(item => item.GAZETTEER_ENTRY.order === 2)
      // console.log(`directMatches: ${directMatches.length}`)
      // console.log(`fuzzyMatches: ${fuzzyMatches.length}`)
      // console.log(`noMatches: ${noMatches.length}`)

      // const alphabeticalComparison = (a, b) => {
      //   const aName = a.GAZETTEER_ENTRY.NAME1.toLowerCase()
      //   const bName = b.GAZETTEER_ENTRY.NAME1.toLowerCase()
      //   if (aName < bName) {
      //     return -1
      //   }
      //   if (aName > bName) {
      //     return 1
      //   }
      //   return 0
      // }

      // Not sure if we want to do this, but it is in acceptance criteria,
      // reason for not would be OS orders the results in likelihood,
      // ie Brighton, West Sussex, comes before Brighton, Cornwall
      // directMatches.sort(alphabeticalComparison)
      // fuzzyMatches.sort(alphabeticalComparison)
      // noMatches.sort(alphabeticalComparison)

      populateResults(englandmatches)
    },
    onConfirm: (value) => {
      if (!value) { 
        panToOSValue(autoCompleteValue)
      } else {
        autoCompleteValue = value
      }
    //  if (value?.GAZETTEER_ENTRY) {
    //    if(value.GAZETTEER_ENTRY.MBR_XMIN) {
    //      panToBbox([value.GAZETTEER_ENTRY.MBR_XMIN, value.GAZETTEER_ENTRY.MBR_YMIN, value.GAZETTEER_ENTRY.MBR_XMAX, value.GAZETTEER_ENTRY.MBR_YMAX])
    //    } else {
    //       panToPoint([value.GAZETTEER_ENTRY.GEOMETRY_X, value.GAZETTEER_ENTRY.GEOMETRY_Y])
    //    }
    //  }
    }
  })
  accessibleAutocomplete({
    element: document.querySelector('#location-container-mobile'),
    id: 'location-mobile',
    minLength: 3,
    placeholder: 'Search for a place in England',
    autoselect: false,
    showNoOptionsFound: true,
    templates: {
      suggestion: getLocationName,
      inputValue: (value) => {
        return value?.GAZETTEER_ENTRY.NAME1
      }
    },
    source: async (query, populateResults) => {
      autoCompleteValue1 = undefined
      console.log(`Search query: ${query}`)
      // get results for query
      console.log('SEARCHING')
      const response = await fetch(`https://api.os.uk/search/names/v1/find?query=${query}&key=rAupKgO6Zh51feoEpNMhxTaR6wYAOAb7&maxResults=100&fq=LOCAL_TYPE:Postcode LOCAL_TYPE:City LOCAL_TYPE:Town LOCAL_TYPE:Village LOCAL_TYPE:Other_Settlement LOCAL_TYPE:Hamlet LOCAL_TYPE:Suburban_Area`)
      // Filter results to exact string matches
      const data = await response.json()
      if (!data.results || data.results.length === 0) {
        throw new Error('No location results found')
      }

      // Strip out any non England results
      const englandmatches = data.results.filter(item => {
        return (item.GAZETTEER_ENTRY.COUNTRY === 'England' && item.GAZETTEER_ENTRY.NAME1.toLowerCase().replaceAll(' ', '').includes(query.toLowerCase().replaceAll(' ', '')))
      })
      populateResults(englandmatches)
    },
    onConfirm: (value) => {
      if (value) { 
        panToOSValueMobile(value)
      } else {
        autoCompleteValue1 = value
      }
    }
  })

  /* document.getElementById('location-mobile').addEventListener('keyup', async (e) => {
   e.preventDefault()
   if (e.key === 'Enter') {
    console.log('Enter button clicked')
     await searchLocationMobile()
   }
 }) */
}
setTimeout(() => { locationInputMobile = document.getElementById('location-mobile') 
// Mobile
document.getElementById('location-mobile').addEventListener('keyup', async (e) => {
   e.preventDefault()
   if (e.key === 'Enter') {
     if (autoCompleteValue1) {
    panToOSValueMobile(autoCompleteValue1)
   } else {
    await searchLocationMobile()
   } 
   }
 })
 }, 2000);
 

