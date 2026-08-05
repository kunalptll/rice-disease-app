import h5py
import json

def clean_dict(d):
    if not isinstance(d, dict):
        if isinstance(d, list):
            for item in d:
                clean_dict(item)
        return
        
    keys_to_remove = []
    keys_to_rename = {}
    
    for k, v in list(d.items()):
        if k == "batch_shape":
            keys_to_rename[k] = "batch_input_shape"
        elif k == "optional" or k == "quantization_config":
            keys_to_remove.append(k)
        else:
            clean_dict(v)
            
    for k in keys_to_remove:
        del d[k]
        
    for old_k, new_k in keys_to_rename.items():
        d[new_k] = d.pop(old_k)

def patch_model():
    f = h5py.File("../models/model.h5", "r+", libver='latest')
    try:
        if "model_config" in f.attrs:
            model_config_str = f.attrs.get("model_config")
            if isinstance(model_config_str, bytes):
                model_config_str = model_config_str.decode("utf-8")
                
            model_config = json.loads(model_config_str)
            clean_dict(model_config)
            
            new_config_str = json.dumps(model_config).encode("utf-8")
            
            # Delete old attr and create new to avoid fixed length string issues
            del f.attrs["model_config"]
            f.attrs.create("model_config", new_config_str)
            
            print("Patched successfully")
        else:
            print("No model_config found")
    finally:
        f.flush()
        f.close()

if __name__ == "__main__":
    patch_model()
