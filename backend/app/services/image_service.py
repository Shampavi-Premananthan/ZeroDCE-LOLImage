"""
Image Processing Service

Handles image enhancement using AI models.
Currently uses placeholder logic - will be replaced with actual Zero-DCE and SwinIR models.
"""

import os
import time
import random
import asyncio
from io import BytesIO
from typing import Dict, Any

from PIL import Image
import numpy as np


class ImageService:
    """Service for processing and enhancing images."""
    
    def __init__(self):
        self.upload_dir = os.path.join(
            os.path.dirname(__file__), "..", "..", "uploads"
        )
        os.makedirs(self.upload_dir, exist_ok=True)
        
        # Backend URL for serving images
        self.base_url = "http://localhost:8000"
    
    async def process_fast(
        self,
        contents: bytes,
        session_id: str,
        extension: str
    ) -> Dict[str, Any]:
        """
        Process image with Fast Mode (Zero-DCE placeholder).
        
        Args:
            contents: Raw image bytes
            session_id: Unique session identifier
            extension: File extension (jpg, png)
            
        Returns:
            Dictionary with URLs and metrics
        """
        start_time = time.time()
        
        # Save original image
        original_filename = f"{session_id}_original.{extension}"
        original_path = os.path.join(self.upload_dir, original_filename)
        
        with open(original_path, "wb") as f:
            f.write(contents)
        
        # Load and process image
        img = Image.open(BytesIO(contents))
        
        # TODO: Replace with actual Zero-DCE model inference
        # For now, apply simple brightness enhancement as placeholder
        enhanced_img = await self._apply_fast_enhancement(img)
        
        # Save enhanced image
        enhanced_filename = f"{session_id}_fast.{extension}"
        enhanced_path = os.path.join(self.upload_dir, enhanced_filename)
        enhanced_img.save(enhanced_path)
        
        # Calculate mock metrics (will be replaced with real PSNR/SSIM)
        psnr, ssim = self._calculate_mock_metrics(mode="fast")
        
        processing_time = time.time() - start_time
        
        return {
            "original_url": f"{self.base_url}/uploads/{original_filename}",
            "enhanced_url": f"{self.base_url}/uploads/{enhanced_filename}",
            "psnr": psnr,
            "ssim": ssim,
            "processing_time": round(processing_time, 2)
        }
    
    async def process_quality(self, session_id: str) -> Dict[str, Any]:
        """
        Process image with Quality Mode (SwinIR placeholder).
        
        Args:
            session_id: Session ID from previous fast enhancement
            
        Returns:
            Dictionary with URL and metrics
        """
        start_time = time.time()
        
        # Find original image
        original_path = self._find_original(session_id)
        if not original_path:
            raise FileNotFoundError("Original image not found")
        
        # Load original image
        img = Image.open(original_path)
        extension = original_path.split(".")[-1]
        
        # TODO: Replace with actual SwinIR model inference
        # Simulate longer processing time for quality mode
        await asyncio.sleep(random.uniform(3.0, 5.0))  # Reduced for demo
        
        # Apply stronger enhancement
        enhanced_img = await self._apply_quality_enhancement(img)
        
        # Save enhanced image
        enhanced_filename = f"{session_id}_quality.{extension}"
        enhanced_path = os.path.join(self.upload_dir, enhanced_filename)
        enhanced_img.save(enhanced_path)
        
        # Quality mode should have better metrics
        psnr, ssim = self._calculate_mock_metrics(mode="quality")
        
        processing_time = time.time() - start_time
        
        return {
            "enhanced_url": f"{self.base_url}/uploads/{enhanced_filename}",
            "psnr": psnr,
            "ssim": ssim,
            "processing_time": round(processing_time, 2)
        }
    
    async def _apply_fast_enhancement(self, img: Image.Image) -> Image.Image:
        """
        Apply fast enhancement (Zero-DCE placeholder).
        
        TODO: Replace with actual Zero-DCE model
        """
        # Simulate async processing
        await asyncio.sleep(random.uniform(0.5, 1.5))
        
        # Simple brightness/contrast adjustment as placeholder
        img_array = np.array(img).astype(float)
        
        # Increase brightness
        enhanced = img_array * 1.3
        
        # Clip values to valid range
        enhanced = np.clip(enhanced, 0, 255).astype(np.uint8)
        
        return Image.fromarray(enhanced)
    
    async def _apply_quality_enhancement(self, img: Image.Image) -> Image.Image:
        """
        Apply quality enhancement (SwinIR placeholder).
        
        TODO: Replace with actual SwinIR model
        """
        # Simple stronger brightness adjustment as placeholder
        img_array = np.array(img).astype(float)
        
        # Stronger enhancement
        enhanced = img_array * 1.5
        
        # Apply gamma correction for better contrast
        enhanced = np.power(enhanced / 255.0, 0.85) * 255.0
        
        # Clip values
        enhanced = np.clip(enhanced, 0, 255).astype(np.uint8)
        
        return Image.fromarray(enhanced)
    
    def _find_original(self, session_id: str) -> str | None:
        """Find the original image for a session."""
        for filename in os.listdir(self.upload_dir):
            if filename.startswith(session_id) and "_original" in filename:
                return os.path.join(self.upload_dir, filename)
        return None
    
    def _calculate_mock_metrics(self, mode: str) -> tuple[float, float]:
        """
        Calculate mock PSNR and SSIM metrics.
        
        TODO: Replace with actual metric calculation using cv2 or skimage
        """
        if mode == "quality":
            psnr = round(random.uniform(28.0, 42.0), 2)
            ssim = round(random.uniform(0.88, 0.99), 4)
        else:
            psnr = round(random.uniform(20.0, 35.0), 2)
            ssim = round(random.uniform(0.75, 0.95), 4)
        
        return psnr, ssim
